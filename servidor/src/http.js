export class HttpError extends Error {
  constructor(status, code, data) { super(code); this.status = status; this.data = data; }
}
