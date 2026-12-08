import { materials, services } from "./company";

export function readQuote(form: FormData) {
  const read = (key: string, limit: number) => {
    const value = form.get(key);
    return typeof value === "string" ? value.trim().slice(0, limit) : "";
  };
  const serviceKey = read("service", 32);
  const service = Object.hasOwn(services, serviceKey) ? services[serviceKey as keyof typeof services] : "";
  const materialId = read("material", 40);
  const material = materials.find(item => item.id === materialId);
  const materialOption = read("materialOption", 100);
  const selectedOption = serviceKey === "materials" && material?.options?.includes(materialOption) ? materialOption : "";
  const name = read("name", 100);
  const reply = read("reply", 160);
  const isEmail = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(reply);
  const location = read("location", 200);
  const errors: Record<string, string> = {};
  if (!service) errors.service = "Choose the service you need.";
  if (!name) errors.name = "Enter your name.";
  if (!isEmail && !(/^[+()\d. -]+$/.test(reply) && reply.replace(/\D/g, "").length >= 7)) {
    errors.reply = "Enter a phone number or email address we can reply to.";
  }
  if (!location) errors.location = "Enter the job location.";
  const lines = [
    ["Service", service], ["Material", material?.name || ""], ["Size or type", selectedOption], ["Job location", location],
    ["Quantity", read("quantity", 80)], ["Timing", read("timing", 100)],
    ["Job details", read("details", 800)], ["Name", name], ["Reply to", reply],
  ].filter(([, value]) => value);
  return {
    errors,
    reply,
    replyEmail: isEmail ? reply : undefined,
    lines,
    subject: `Bakersfield Dirt quote request — ${service}`,
    body: lines.map(([label, value]) => `${label}: ${value}`).join("\n"),
  };
}
