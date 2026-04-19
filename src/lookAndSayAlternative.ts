import { getMiddleTwoDigits } from "./lookAndSay";

const validatePositiveInteger = (n: number): void => {
  if (!Number.isInteger(n) || n <= 0) {
    throw new Error("n must be a positive integer");
  }
};

/**
 * 정규식으로 연속된 동일 숫자(run)를 잘라
 * 각 구간을 "개수 + 숫자"로 이어 붙여 다음 항을 만듭니다.
 *
 * 정규식 패턴은 연속된 동일 숫자 덩어리를 각각 한 번씩 매칭합니다(코드의 `match` 참고).
 * 명령형 루프 대신 선언적으로 "구간 목록 → 변환" 흐름을 표현할 수 있습니다.
 */
export const buildNextTermWithRegex = (term: string): string => {
  if (term.length === 0) {
    throw new Error("term must not be empty");
  }

  const runs = term.match(/(\d)\1*/g);
  if (!runs) {
    throw new Error("term must contain only digits");
  }

  return runs.map((run) => `${run.length}${run[0]}`).join("");
};

/**
 * n번째 항을 재귀로 정의합니다.
 * L1 = "1", Ln = next(Ln-1).
 * 스택 사용량은 O(n)이지만 코드가 수학적 정의와 직결됩니다.
 */
export const buildNthTermRecursive = (n: number): string => {
  validatePositiveInteger(n);

  if (n === 1) {
    return "1";
  }

  return buildNextTermWithRegex(buildNthTermRecursive(n - 1));
};

/**
 * 과제 최종 답: 정규식 기반 next + 재귀 기반 nth + 공통 middle-two 추출.
 */
export const solveWithRegexAndRecursion = (n: number): string => {
  return getMiddleTwoDigits(buildNthTermRecursive(n));
};
