const options = [
  ["google", "Google"],
  ["linkedin", "LinkedIn"],
  ["facebook", "Facebook"],
  ["instagram", "Instagram"],
  ["conference_or_industry_event", "Conference or industry event"],
  ["ireps_demo_or_training", "iREPS demo or training"],
  ["municipality_utility_or_partner_organisation", "Municipality, utility or partner organisation", "Organisation name", true],
  ["specific_individual", "Specific individual", "Person’s name", true],
  ["other", "Other", "Please specify", false],
];

const detailLimit = 160;

export const referralSourceField = `
<div class="field full">
  <label for="referral-source">How did you hear about iREPS? <span class="optional">(optional)</span></label>
  <select id="referral-source" name="referralSource">
    <option value="">Select an option</option>
    ${options.map(([value, label]) => `<option value="${value}">${label}</option>`).join("")}
  </select>
</div>
<div class="field full" id="referral-source-details-field" hidden>
  <label for="referral-source-details">
    <span id="referral-source-details-label"></span>
    <span id="referral-source-details-required" class="mandatory" hidden>*</span>
    <span id="referral-source-details-optional" class="optional" hidden>(optional)</span>
  </label>
  <input id="referral-source-details" name="referralSourceDetails" maxlength="${detailLimit}" disabled
    aria-describedby="referral-source-details-error">
  <p class="error" id="referral-source-details-error" hidden></p>
</div>`;

export function bindReferralSourceField(doc, form, listen) {
  const source = doc.getElementById("referral-source");
  const details = doc.getElementById("referral-source-details");
  const field = doc.getElementById("referral-source-details-field");
  const label = doc.getElementById("referral-source-details-label");
  const requiredMarker = doc.getElementById("referral-source-details-required");
  const optionalMarker = doc.getElementById("referral-source-details-optional");
  const error = doc.getElementById("referral-source-details-error");

  function clearError() {
    details.removeAttribute("aria-invalid");
    error.hidden = true;
    error.textContent = "";
  }

  function syncDetails(value) {
    const option = options.find(([sourceValue]) => sourceValue === value);
    const detailLabel = option?.[2];
    const required = option?.[3] === true;
    details.value = "";
    details.disabled = !detailLabel;
    details.required = required;
    label.textContent = detailLabel ?? "";
    field.hidden = !detailLabel;
    requiredMarker.hidden = !required;
    optionalMarker.hidden = required;
    clearError();
  }

  listen(source, "change", () => syncDetails(source.value));
  listen(details, "input", clearError);
  listen(form, "reset", () => syncDetails(""));

  return function validateReferralSource() {
    if (details.disabled) return true;
    const value = details.value.trim();
    const message = details.required && !value
      ? `Enter the ${label.textContent.toLowerCase()}.`
      : value.length > detailLimit ? `Use no more than ${detailLimit} characters.` : "";
    if (!message) return true;
    details.setAttribute("aria-invalid", "true");
    error.textContent = message;
    error.hidden = false;
    details.focus();
    return false;
  };
}
