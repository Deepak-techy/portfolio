import Api from "../services/Api";

export async function contactSubmit(body) {
  const response = await Api.post("/deepak-contact-form", {
    body,
  });
  return response;
}
