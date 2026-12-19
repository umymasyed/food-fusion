"use client";
import { useState, useEffect } from "react";
import { Toolbar, BookingCard, ConfirmDialog } from "@ff/ui";
type Booking = {
  name: string;
  id: string;
  time: string;
  people: number;
  status: string;
};
const key = "ff.demo.main.schedule.v2";
const tabs = ["New Order", "Ongoing", "Completed"];
function date(offset: number) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export default function Schedule() {
  const [rows, set] = useState<Booking[]>([]);
  const [tab, select] = useState("Ongoing"),
    [q, search] = useState(""),
    [cancel, ask] = useState(""),
    [edit, change] = useState<Booking>();
  useEffect(() => {
    const saved = localStorage.getItem(key);
    set(
      saved
        ? JSON.parse(saved)
        : [
            "Mr. Rahul Vijay",
            "Mrs. Parul Singh",
            "Mr. Shivam Singh",
            "Ms. Poonam",
            "Mr. Ritesh Sharma",
          ].map((name, i) => ({
            name,
            id: String(1234567 + i),
            people: [4, 8, 8, 2, 4][i],
            time: date(i < 3 ? 0 : 1) + "T" + (14 + i) + ":30",
            status: "Ongoing",
          })),
    );
  }, []);
  function save(next: Booking[]) {
    localStorage.setItem(key, JSON.stringify(next));
    set(next);
  }
  function finish(id: string, status: string) {
    save(rows.map((r) => (r.id === id ? { ...r, status } : r)));
    ask("");
  }
  const visible = rows
    .filter(
      (r) =>
        (tab === "Ongoing" ? r.status === tab : r.status !== "Ongoing") &&
        (r.name + r.id).toLowerCase().includes(q.toLowerCase()),
    )
    .sort((a, b) => a.time.localeCompare(b.time));
  return (
    <>
      <Toolbar
        title="Schedule Order"
        options={tabs}
        value={tab}
        select={(v) => {
          change(undefined);
          select(v);
        }}
        query={q}
        search={search}
      />
      {tab === "New Order" ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            const row = {
              id: edit?.id || String(Date.now()),
              name: String(fd.get("name")).trim(),
              people: Number(fd.get("people")),
              time: String(fd.get("time")),
              status: "Ongoing",
            };
            if (!row.name) return;
            save([...rows.filter((r) => r.id !== row.id), row]);
            change(undefined);
            select("Ongoing");
            search("");
          }}
        >
          <label>
            Guest name
            <input required name="name" defaultValue={edit?.name} />
          </label>
          <label>
            Guests
            <input
              type="number"
              name="people"
              min="1"
              max="12"
              required
              defaultValue={edit?.people || 2}
            />
          </label>
          <label>
            Date and time
            <input
              required
              name="time"
              type="datetime-local"
              defaultValue={edit?.time}
            />
          </label>
          <button className="primary">Save booking</button>
        </form>
      ) : (
        <>
          {!visible.length && <p>No matching bookings.</p>}
          {Array.from(new Set(visible.map((r) => r.time.slice(0, 10)))).map(
            (day) => (
              <div key={day} className="group">
                <h2>
                  {day === date(0)
                    ? "Today"
                    : day === date(1)
                      ? "Tomorrow"
                      : day}
                </h2>
                <div className="bookings">
                  {visible
                    .filter((r) => r.time.startsWith(day))
                    .map((r) => (
                      <BookingCard
                        key={r.id}
                        {...r}
                        time={new Date(r.time).toLocaleString("en-IN", {
                          dateStyle: "short",
                          timeStyle: "short",
                        })}
                        actions={
                          tab === "Ongoing" && (
                            <>
                              <button
                                onClick={() => {
                                  change(r);
                                  select("New Order");
                                }}
                              >
                                Edit
                              </button>
                              <button onClick={() => ask(r.id)}>Cancel</button>
                            </>
                          )
                        }
                      >
                        {tab === "Ongoing" ? (
                          <button onClick={() => finish(r.id, "Completed")}>
                            Mark completed
                          </button>
                        ) : (
                          <strong>{r.status}</strong>
                        )}
                      </BookingCard>
                    ))}
                </div>
              </div>
            ),
          )}
        </>
      )}
      {cancel && (
        <ConfirmDialog
          title="Cancel Schedule?"
          onClose={() => ask("")}
          confirm={() => finish(cancel, "Cancelled")}
        />
      )}
    </>
  );
}
