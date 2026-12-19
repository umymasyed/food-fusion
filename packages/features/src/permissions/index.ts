const permissions = {
  settle: ["cashier"],
  pricing: ["admin"],
  prepare: ["kitchen"],
  approveVoid: ["manager", "admin"],
};
export const can = (role: string, action: keyof typeof permissions) =>
  permissions[action].includes(role);
