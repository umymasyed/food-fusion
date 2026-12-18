import { Brand, RoleIcon } from "@ff/ui";
import Link from "next/link";
export default function Roles() {
  return (
    <>
      <Brand />
      <div className="choices">
        {["Cashier", "Staff", "Captain", "Chef"].map((role, i) => (
          <Link
            key={role}
            href={
              [
                "/pos",
                "http://127.0.0.1:3005",
                "http://127.0.0.1:3002",
                "http://127.0.0.1:3004",
              ][i]
            }
          >
            <RoleIcon index={i} />
            {role}
          </Link>
        ))}
      </div>
      <p>Other roles require their own local server.</p>
    </>
  );
}
