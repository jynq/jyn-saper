import { describe, expect, it } from "vitest";
import { parseBestTimes } from "./bestTimes";

describe("parseBestTimes", () => {
  it("reads saved times", () => {
    expect(parseBestTimes('{"laka":0,"spacer":42}')).toEqual({
      laka: 0,
      spacer: 42,
    });
  });

  it.each([null, "", "null", "5", "not json"])(
    "returns no times for %j",
    (raw) => {
      expect(parseBestTimes(raw)).toEqual({});
    },
  );

  it("drops entries that are not valid times", () => {
    expect(parseBestTimes('{"a":"12","b":null,"c":-1,"d":7}')).toEqual({ d: 7 });
  });
});
