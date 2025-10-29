
export class ORMError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ORMError";
  }
}
