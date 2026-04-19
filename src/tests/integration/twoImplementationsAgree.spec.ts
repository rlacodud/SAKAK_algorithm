import { solve } from "../../lookAndSay";
import { solveWithRegexAndRecursion } from "../../lookAndSayAlternative";

describe("두 구현의 결과 일치", () => {
  it("동일한 n에 대해 solve와 solveWithRegexAndRecursion가 같다", () => {
    const ns = [4, 5, 6, 7, 8, 10, 15, 20];
    for (const n of ns) {
      expect(solveWithRegexAndRecursion(n)).toBe(solve(n));
    }
  });
});
