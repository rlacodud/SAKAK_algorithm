import { buildNextTerm } from "../../lookAndSay";

describe("buildNextTerm", () => {
  it("1을 11로 변환한다", () => {
    expect(buildNextTerm("1")).toBe("11");
  });

  it("11을 21로 변환한다", () => {
    expect(buildNextTerm("11")).toBe("21");
  });

  it("1211을 111221로 변환한다", () => {
    expect(buildNextTerm("1211")).toBe("111221");
  });

  it("빈 문자열이 들어오면 에러를 던진다", () => {
    expect(() => buildNextTerm("")).toThrow();
  });
});
