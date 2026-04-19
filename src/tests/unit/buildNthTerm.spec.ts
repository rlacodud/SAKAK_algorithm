import { buildNthTerm } from "../../lookAndSay";

describe("buildNthTerm", () => {
  it("1번째 항을 반환한다", () => {
    expect(buildNthTerm(1)).toBe("1");
  });

  it("5번째 항을 반환한다", () => {
    expect(buildNthTerm(5)).toBe("111221");
  });

  it("8번째 항을 반환한다", () => {
    expect(buildNthTerm(8)).toBe("1113213211");
  });

  it("잘못된 n이면 에러를 던진다", () => {
    expect(() => buildNthTerm(0)).toThrow();
    expect(() => buildNthTerm(-1)).toThrow();
  });
});
