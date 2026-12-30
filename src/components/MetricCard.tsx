import { useId } from "react";
import { Tooltip } from "react-tooltip";

interface Props {
  label: string;
  value: string | number;
  help: string;
  highlight?: boolean;
}

export function MetricCard({ label, value, help, highlight }: Props) {
  const id = useId();

  return (
    <div
      data-tooltip-id={id}
      data-tooltip-content={help}
      className="cursor-help rounded-lg border border-zinc-700 bg-zinc-900 p-3.5"
    >
      <small className="text-zinc-400">{label}</small>
      <div
        className={`text-xl font-bold ${highlight ? "text-green-400" : "text-white"}`}
      >
        {value}
      </div>
      <Tooltip id={id} className="z-10 max-w-60 !text-xs" />
    </div>
  );
}
