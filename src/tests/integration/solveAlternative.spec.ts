import { solveWithRegexAndRecursion } from "../../lookAndSayAlternative";

describe("solveWithRegexAndRecursion (통합)", () => {
  it("과제 예시를 만족한다", () => {
    expect(solveWithRegexAndRecursion(5)).toBe("12");
    expect(solveWithRegexAndRecursion(8)).toBe("21");
  });
});
