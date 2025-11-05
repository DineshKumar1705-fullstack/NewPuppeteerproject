export default class BaseExtractor {
  constructor(page) {
    this.page = page;
  }

  async extract() {
    throw new Error("extract() method must be implemented by subclass");
  }
}
