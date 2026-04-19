import { getMiddleTwoDigits } from "../../lookAndSay";

describe("getMiddleTwoDigits", () => {
  it("짝수 길이 문자열의 가운데 두 자리를 반환한다", () => {
    expect(getMiddleTwoDigits("111221")).toBe("12");
    expect(getMiddleTwoDigits("1113213211")).toBe("21");
  });

  it("홀수 길이 문자열이면 에러를 던진다", () => {
    expect(() => getMiddleTwoDigits("121")).toThrow();
  });
});
