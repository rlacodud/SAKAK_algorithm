import {
  buildNextTermWithRegex,
  buildNthTermRecursive,
  solveWithRegexAndRecursion,
} from "../../lookAndSayAlternative";

describe("buildNextTermWithRegex", () => {
  it("기본 예시와 순회 구현과 동일한 결과를 낸다", () => {
    expect(buildNextTermWithRegex("1")).toBe("11");
    expect(buildNextTermWithRegex("11")).toBe("21");
    expect(buildNextTermWithRegex("1211")).toBe("111221");
  });

  it("빈 문자열이면 에러를 던진다", () => {
    expect(() => buildNextTermWithRegex("")).toThrow();
  });
});

describe("buildNthTermRecursive", () => {
  it("반복 구현과 동일한 n번째 항을 반환한다", () => {
    expect(buildNthTermRecursive(1)).toBe("1");
    expect(buildNthTermRecursive(5)).toBe("111221");
    expect(buildNthTermRecursive(8)).toBe("1113213211");
  });

  it("잘못된 n이면 에러를 던진다", () => {
    expect(() => buildNthTermRecursive(0)).toThrow();
  });
});

describe("solveWithRegexAndRecursion", () => {
  it("과제 예시와 일치한다", () => {
    expect(solveWithRegexAndRecursion(5)).toBe("12");
    expect(solveWithRegexAndRecursion(8)).toBe("21");
  });
});
