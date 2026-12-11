import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Minus, Plus } from "lucide-react";
import { clanMilestones, giftTiers, offeringGroups, personalMilestones, rites } from "@/content/temple/data";
import { makeOffering } from "@/lib/temple.functions";
import { MERIT_CAP_PER_OFFERING, WEEKLY_OFFERINGS, basketTotals, offeringSummary, templeError } from "@/lib/temple";
import { useTempleState, when } from "./useTemple";

export function OfferingDesk() {
  const { user, state, refresh } = useTempleState();
  const offer = useServerFn(makeOffering);
  const [qty, setQty] = useState<Record<string, number>>({});
  const [toSelf, setToSelf] = useState(true);
  const [beneficiary, setBeneficiary] = useState("");
  const [error, setError] = useState("");
  const [summary, setSummary] = useState("");
  const [copied, setCopied] = useState(false);

  const lines = Object.entries(qty).flatMap(([name, n]) => (n > 0 ? [{ name, qty: n }] : []));
  const totals = basketTotals(lines);
  const used = state?.offeringsThisWeek ?? 0;
  const silver = state?.account.silver ?? 0;
  const merit = state?.account.merit ?? 0;

  const submit = useMutation({
    mutationFn: () => offer({ data: { lines, toSelf, beneficiary } }),
    onSuccess: async (result) => {
      if (!result.ok) {
        setError(templeError(result.error));
        return;
      }
      setSummary(
        offeringSummary({
          player: state?.characterName ?? "",
          beneficiary: toSelf ? "Bản thân" : beneficiary,
          items: result.items,
          silver: result.silver,
          merit: result.merit,
        }),
      );
      setCopied(false);
      setQty({});
      await refresh();
    },
    onError: () => setError(templeError("UNKNOWN")),
  });

  const change = (name: string, by: number) =>
    setQty((current) => ({ ...current, [name]: Math.max(0, (current[name] ?? 0) + by) }));

  let blocked = "";
  if (!user) blocked = "Đăng nhập để cúng dường.";
  else if (state && !state.account.unlocked) blocked = templeError("LOCKED");
  else if (used >= WEEKLY_OFFERINGS) blocked = `Tuần này bạn đã cúng dường đủ ${WEEKLY_OFFERINGS} lần.`;
  else if (totals.merit > 0 && totals.silver > silver) blocked = templeError("NO_SILVER");
  else if (!toSelf && totals.merit > 0 && beneficiary.trim() === "") blocked = "Ghi rõ đối tượng cầu phúc.";

  return (
    <div>
      <p className="ref-text">
        Tại website, mỗi người chơi chỉ được cúng dường tối đa {MERIT_CAP_PER_OFFERING} công đức/lần, mỗi
        tuần được cúng dường {WEEKLY_OFFERINGS} lần.
        {user && state ? ` Tuần này bạn đã cúng dường ${used}/${WEEKLY_OFFERINGS} lần.` : ""}
      </p>

      <div className="offer-layout">
        <div className="offer-groups">
          {offeringGroups.map((group) => (
            <section key={group.name}>
              <h3 className="doc-heading">{group.name}</h3>
              <ul className="offer-list">
                {group.items.map((item) => {
                  const n = qty[item.name] ?? 0;
                  const full = totals.merit + item.merit > MERIT_CAP_PER_OFFERING;
                  return (
                    <li key={item.name} className={n > 0 ? "is-chosen" : undefined}>
                      <span className="offer-name">{item.name}</span>
                      <span className="offer-cost">
                        {item.merit} công đức · {item.silver} Hòa bạc
                      </span>
                      <span className="offer-stepper">
                        <button
                          type="button"
                          aria-label={`Bớt ${item.name}`}
                          disabled={n === 0}
                          onClick={() => change(item.name, -1)}
                        >
                          <Minus className="size-4" aria-hidden />
                        </button>
                        <output aria-label={`Số lượng ${item.name}`}>{n}</output>
                        <button
                          type="button"
                          aria-label={`Thêm ${item.name}`}
                          disabled={full}
                          onClick={() => change(item.name, 1)}
                        >
                          <Plus className="size-4" aria-hidden />
                        </button>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        <aside className="offer-summary">
          <h3 className="label-caps">Lễ vật đã chọn</h3>
          {totals.items.length === 0 ? (
            <p className="offer-empty">Chưa chọn lễ vật nào.</p>
          ) : (
            <ul className="offer-chosen">
              {totals.items.map((item) => (
                <li key={item.name}>
                  <span>
                    {item.name} × {item.qty}
                  </span>
                  <span>{item.merit} CD</span>
                </li>
              ))}
            </ul>
          )}
          <dl className="offer-totals">
            <div>
              <dt>Tổng chi phí lễ vật</dt>
              <dd data-testid="offer-silver">{totals.silver} Hòa bạc</dd>
            </div>
            <div>
              <dt>Tổng công đức</dt>
              <dd data-testid="offer-merit">
                {totals.merit}/{MERIT_CAP_PER_OFFERING}
              </dd>
            </div>
          </dl>
          <fieldset className="offer-target">
            <legend>Đối tượng cầu phúc</legend>
            <label>
              <input type="radio" name="target" checked={toSelf} onChange={() => setToSelf(true)} /> Bản thân
            </label>
            <label>
              <input type="radio" name="target" checked={!toSelf} onChange={() => setToSelf(false)} /> Hồi
              hướng cho OC cụ thể/gia tộc
            </label>
            {toSelf ? null : (
              <input
                className="temple-input"
                aria-label="Tên OC hoặc gia tộc được hồi hướng"
                placeholder="Tên OC hoặc gia tộc"
                value={beneficiary}
                maxLength={120}
                onChange={(event) => setBeneficiary(event.target.value)}
              />
            )}
          </fieldset>
          <button
            type="button"
            className="temple-btn temple-btn-lg"
            disabled={blocked !== "" || totals.merit < 1 || submit.isPending}
            onClick={() => {
              setError("");
              submit.mutate();
            }}
          >
            Cúng dường
          </button>
          {blocked ? <p className="temple-note">{blocked}</p> : null}
          {error ? <p className="temple-error">{error}</p> : null}
        </aside>
      </div>

      {summary ? (
        <section className="temple-block">
          <h3 className="doc-heading">Đã ghi nhận công đức</h3>
          <pre className="temple-summary">{summary}</pre>
          <button
            type="button"
            className="temple-btn"
            onClick={() => void navigator.clipboard.writeText(summary).then(() => setCopied(true))}
          >
            {copied ? "Đã chép" : "Chép tổng kết"}
          </button>
        </section>
      ) : null}

      {state && state.offerings.length > 0 ? (
        <section className="temple-block">
          <h3 className="doc-heading">Các lần cúng dường</h3>
          <ul className="temple-log">
            {state.offerings.map((row) => (
              <li key={row.id}>
                <time>{when(row.createdAt)}</time>
                <span>
                  <strong>{row.merit} công đức</strong> · {row.silver} Hòa bạc · cầu phúc cho {row.beneficiary}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="temple-block">
        <h3 className="doc-heading">Mốc thưởng cá nhân</h3>
        <ol className="milestones">
          {personalMilestones.map((m) => (
            <li key={m.at} className={user && merit >= m.at ? "is-reached" : undefined}>
              <b>{m.at}</b>
              <span>{m.reward}</span>
            </li>
          ))}
        </ol>
      </section>

      <details className="temple-details">
        <summary>Mốc thưởng công đức gia tộc</summary>
        <ol className="milestones">
          {clanMilestones.map((m) => (
            <li key={m.at}>
              <b>{m.at}</b>
              <span>{m.reward}</span>
            </li>
          ))}
        </ol>
      </details>
      <details className="temple-details">
        <summary>Lễ tế – Chính Giác Cung</summary>
        <div className="ref-table-scroll">
          <table className="ref-table">
            <thead>
              <tr>
                <th>TT</th>
                <th>Lễ</th>
                <th>Công đức</th>
                <th>Chi phí làm lễ</th>
                <th>Tổng chi phí</th>
              </tr>
            </thead>
            <tbody>
              {rites.map((rite) => (
                <tr key={rite.no}>
                  <td>{rite.no}</td>
                  <td>{rite.name}</td>
                  <td>{rite.merit}</td>
                  <td>{rite.gold}</td>
                  <td>{rite.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
      {giftTiers.map((tier) => (
        <details key={tier.name} className="temple-details">
          <summary>
            Lễ vật dâng lên trong lễ tế — {tier.name} ({tier.items.length})
          </summary>
          <ul className="gift-list">
            {tier.items.map((item) => (
              <li key={item.name}>
                <span>{item.name}</span>
                <span>
                  {item.silver} Hòa bạc · {item.merit} công đức
                </span>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
