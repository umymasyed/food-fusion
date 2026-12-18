import { useRegister } from "@/providers/RegisterProvider";
export default function ActiveTable() {
  const { table, save } = useRegister();
  return (
    <label>
      Active table　
      <select
        value={table}
        onChange={(e) => save({ table: Number(e.target.value) })}
      >
        {Array.from({ length: 18 }, (_, i) => (
          <option key={i} value={i + 1}>
            Table {i + 1}
          </option>
        ))}
      </select>
    </label>
  );
}
