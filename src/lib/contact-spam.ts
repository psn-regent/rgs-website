// A small local list. No addresses go to an email reputation service.
// Never treat a privacy relay or a temporary inbox alone as a reason to reject.
const temporaryDomains = [
  "10minutemail.com",
  "dispostable.com",
  "getnada.com",
  "grr.la",
  "guerrillamail.com",
  "guerrillamail.net",
  "guerrillamail.org",
  "maildrop.cc",
  "mailinator.com",
  "sharklasers.com",
  "temp-mail.org",
  "throwawaymail.com",
  "yopmail.com",
  "yopmail.fr",
];

const pitches = [
  /\b(?:buy|sell|cheap|high quality|dofollow|do-follow)\s+(?:quality\s+)?backlinks?\b/,
  /\b(?:guaranteed (?:first page|rankings?|returns?|profits?)|rank (?:your (?:site|website) )?(?:#1|number one) on google)\b/,
  /\b(?:casino bonus|free spins|no deposit bonus|crypto giveaway|double your (?:money|investment))\b/,
  /\b(?:click here (?:to (?:claim|win)|now)|claim your (?:prize|bonus)|limited time offer|act now)\b/,
  /\b(?:bulk (?:email|sms) lists?|buy (?:followers|likes|subscribers))\b/,
];

export function normaliseMessage(message: string) {
  return message
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u200b\ufeff]/g, "")
    .replace(/\s+/gu, " ")
    .trim();
}

export function assessEnquiry(
  domain: string,
  message: string,
  solvedAt: number,
  now = Date.now(),
) {
  const host = domain.toLowerCase();
  const temporary = temporaryDomains.some(
    (d) => host === d || host.endsWith("." + d),
  );
  // Use the verified Turnstile event, never a client clock or a compulsory wait.
  const fast = now >= solvedAt && now - solvedAt < 1500;
  const body = normaliseMessage(message);
  const links = body.match(/(?:https?:\/\/|www\.)[^\s]+/g) ?? [];
  const sales = pitches.filter((pattern) => pattern.test(body)).length;

  // Repeated four-word phrases, excluding URLs. Bound work by the form's 2,000 character limit.
  const words =
    body
      .replace(/(?:https?:\/\/|www\.)[^\s]+/g, " ")
      .match(/[\p{L}\p{N}]+/gu) ?? [];
  const phrases = new Map<string, number>();
  let repeated = false;
  for (let i = 3; i < words.length; i++) {
    const phrase = words.slice(i - 3, i + 1).join(" ");
    const count = (phrases.get(phrase) ?? 0) + 1;
    if (count >= 3) {
      repeated = true;
      break;
    }
    phrases.set(phrase, count);
  }
  const score =
    Number(fast) +
    Number(temporary) +
    (repeated ? 2 : 0) +
    (links.length >= 4 ? 2 : links.length >= 2 ? 1 : 0) +
    Math.min(2, sales) * 2;
  // A fast applicant sending several portfolio links still passes.
  return {
    fast,
    temporary,
    score,
    blocked: score >= 5 && (sales > 0 || repeated),
  };
}
