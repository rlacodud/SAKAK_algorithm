import { solve } from "../../lookAndSay";

describe("solve", () => {
  it("예시 n=5를 해결한다", () => {
    expect(solve(5)).toBe("12");
  });

  it("예시 n=8을 해결한다", () => {
    expect(solve(8)).toBe("21");
  });
});
