import { TableStatusBadge } from "@ff/features/tables";
import { useState } from "react";
import { TableCard, Toolbar } from "@ff/ui";
const floors = ["Ground Floor", "First Floor", "Second Floor"];
export default function TableBoard({
  active,
  guest,
  choose,
}: {
  active: number;
  guest: (id: number) => string;
  choose: (id: number) => void;
}) {
  const [floor, set] = useState(
    floors[Math.floor((active - 1) / 6)] || floors[0],
  );
  const [q, search] = useState("");
  return (
    <>
      <Toolbar
        title="Book Table"
        options={floors}
        value={floor}
        select={set}
        query={q}
        search={search}
      />
      {["2 members", "4 members", "Family"].map((label, i) => (
        <div className="group" key={label}>
          <h2>Table for {label}</h2>
          <div className="row">
            {[1, 2]
              .map((n) => n + i * 2 + 6 * floors.indexOf(floor))
              .filter((id) =>
                ("table " + id + " " + guest(id))
                  .toLowerCase()
                  .includes(q.toLowerCase()),
              )
              .map((id) => (
                <div key={id}>
                  <TableCard
                    key={id}
                    id={id}
                    active={id === active}
                    guest={guest(id)}
                    choose={() => choose(id)}
                  />
                  <TableStatusBadge
                    status={guest(id) ? "seated" : "available"}
                  />
                </div>
              ))}
          </div>
        </div>
      ))}
    </>
  );
}
