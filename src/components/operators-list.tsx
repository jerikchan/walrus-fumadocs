import operators from "@/data/operators.json";

type Operators = typeof operators;

type Network = keyof Operators;
type Kind = keyof Operators[Network];
type OperatorInfo = {
  operator?: string;
  cache?: boolean;
  functional?: boolean;
};

type Props = {
  network: Network;
  kind: Kind;
};

const statusIcon = (value: unknown) => {
  if (value === true) return "✅";
  if (value === false) return "❌";
  return "❓";
};

export function OperatorsList({ network, kind }: Props) {
  const networkData = operators[network] ?? {};
  const entries = Object.entries(networkData[kind] ?? {}) as [
    string,
    OperatorInfo,
  ][];

  if (entries.length === 0) {
    return <p>No {kind} listed for {network}.</p>;
  }

  return (
    <div className="my-6 overflow-x-auto">
      <table className="min-w-full border-separate border-spacing-y-2">
        <thead>
          <tr className="text-left text-sm text-fd-muted-foreground">
            <th className="py-2 pe-4">Endpoint</th>
            <th className="py-2 pe-4">Operator</th>
            {kind === "aggregators" ? (
              <>
                <th className="py-2 pe-4">Cache</th>
                <th className="py-2 pe-4">Functional</th>
              </>
            ) : null}
          </tr>
        </thead>
        <tbody>
          {entries.map(([endpoint, value]) => (
            <tr key={endpoint} className="bg-fd-secondary/40 text-sm align-top">
              <td className="py-2 pe-4 font-mono text-[13px]">
                <a
                  href={endpoint}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-fd-primary underline"
                >
                  {endpoint}
                </a>
              </td>
              <td className="py-2 pe-4">{value.operator ?? "Unknown operator"}</td>
              {kind === "aggregators" ? (
                <>
                  <td className="py-2 pe-4">{statusIcon(value.cache)}</td>
                  <td className="py-2 pe-4">{statusIcon(value.functional)}</td>
                </>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
