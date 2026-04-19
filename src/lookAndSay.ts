/**
 * 입력값이 올바른지 먼저 확인하는 함수
 * 과제 조건에서 n은 양의 정수이기 때문에 기본적인 방어 로직을 추가했습니다.
 */
const validatePositiveInteger = (n: number): void => {
  if (!Number.isInteger(n) || n <= 0) {
    throw new Error("n must be a positive integer");
  }
};

/**
 * 이전 항을 기반으로 다음 항을 생성하는 함수
 *
 * 접근 방식:
 * 문자열을 왼쪽부터 순회하면서
 * 같은 숫자가 몇 번 반복되는지 count로 세고
 * count + 숫자 형태로 결과 문자열에 이어 붙였습니다.
 *
 * 예:
 * 111221
 * → 111 / 22 / 1
 * → 31 / 22 / 11
 * → 312211
 *
 * 문제 정의와 가장 직접적으로 대응되는 방식이라
 * 가독성과 설명 측면에서 적절하다고 판단했습니다.
 */
export const buildNextTerm = (term: string): string => {
  if (term.length === 0) {
    throw new Error("term must not be empty");
  }

  let result = "";
  let count = 1;

  for (let i = 1; i <= term.length; i += 1) {
    /**
     * 현재 문자와 이전 문자가 같으면 count 증가
     */
    if (term[i] === term[i - 1]) {
      count += 1;
      continue;
    }

    /**
     * 숫자가 바뀌는 시점에
     * count와 숫자를 붙여 결과 문자열에 추가
     */
    result += `${count}${term[i - 1]}`;

    /**
     * 다음 숫자를 세기 위해 count 초기화
     */
    count = 1;
  }

  return result;
};

/**
 * n번째 항을 생성하는 함수
 *
 * 첫 번째 항은 항상 "1"로 시작하기 때문에
 * 반복문을 통해 이전 항을 계속 갱신하는 방식으로 구현했습니다.
 *
 * 재귀 방식도 고려했지만,
 * 반복문이 디버깅과 흐름 파악이 더 명확하다고 판단했습니다.
 */
export const buildNthTerm = (n: number): string => {
  validatePositiveInteger(n);

  let current = "1";

  /**
   * 이미 L1 = "1" 이므로
   * n-1번 만큼 다음 항을 생성하면 Ln을 얻을 수 있습니다.
   */
  for (let i = 1; i < n; i += 1) {
    current = buildNextTerm(current);
  }

  return current;
};

/**
 * 가운데 두 자리 숫자를 추출하는 함수
 *
 * 문자열 길이가 짝수라고 가정하고,
 * 가운데 index를 기준으로 앞뒤 한 자리씩 가져옵니다.
 *
 * 예:
 * 111221 (길이 6)
 * 가운데 index = 3
 * → index 2 ~ 3 추출 → 12
 *
 * 문제 요구사항에 맞춰 정확히 두 자리만 반환하도록 했습니다.
 */
export const getMiddleTwoDigits = (term: string): string => {
  /**
   * 가운데 두 자리를 정확히 구하기 위해서는
   * 문자열 길이가 짝수여야 합니다.
   */
  if (term.length % 2 !== 0) {
    throw new Error("term length must be even");
  }

  const mid = term.length / 2;

  return term.slice(mid - 1, mid + 1);
};

/**
 * 최종 문제 해결 함수
 *
 * 1. n번째 항 생성
 * 2. 가운데 두 자리 추출
 *
 * 두 단계를 분리해서 구현한 이유는
 * 각 단계별 테스트가 가능하도록 하기 위해서입니다.
 */
export const solve = (n: number): string => {
  const nthTerm = buildNthTerm(n);

  return getMiddleTwoDigits(nthTerm);
};
