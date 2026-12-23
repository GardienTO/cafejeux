// Généré depuis quat.swf par tools/flash-converter : ne pas modifier à la main.
export default ({
  add, amount, call, callValue, caught, create, get, implement, namesOf, random, read, set, setProperty, turn, write,
}) => [
  // sprite 9, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 17, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 30, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 30, frame 3
  function (clip) {
  },
  // sprite 32, frame 1
  function (clip) {
    write(clip, "+", random(10));
    setProperty(clip, "", 10, read(clip, "+"));
  },
  // sprite 42, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 44, frame 1
  function (clip) {
    write(clip, "+", random(10));
    setProperty(clip, "", 10, read(clip, "+"));
  },
  // main, frame 1
  function (clip) {
    let r1, r2, t1, s0, r0, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12, t13, t14, t15, t16, t17;
    write(clip, ")PVyX", function f2() {
      return call(get(read(clip, "[8X6+"), "7]AJ"), "__string_rec", this, "-g");
    });
    r1 = create(read(clip, "Object"));
    write(clip, "[8X6+", r1);
    r2 = get(read(clip, "_global"), "flash");
    t1 = namesOf(r2);
    s0 = t1;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t2 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t2, "}ZF-m", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "display");
    t3 = namesOf(r2);
    s0 = t3;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t4 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t4, "_MovieClip", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "_MovieClip");
    t5 = namesOf(r2);
    s0 = t5;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r1 = create(read(clip, "Object"));
    write(clip, "9K", r1);
    r2 = get(read(clip, "_global"), "9K");
    t6 = namesOf(r2);
    s0 = t6;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t7 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t7, "text", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "text");
    t8 = namesOf(r2);
    s0 = t8;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    t9 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t9, "3[4k{", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "filters");
    t10 = namesOf(r2);
    s0 = t10;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f3() {
    };
    write(clip, "=(,aA", r0);
    set(r0, "__name__", ["=(,aA"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    t11 = read(clip, "[8X6+");
    r1 = create(read(clip, "Object"));
    set(t11, "0000", r1);
    r2 = get(get(read(clip, "_global"), "flash"), "geom");
    t12 = namesOf(r2);
    s0 = t12;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f4(r2, r3) {
      set(this, "9]A", r2);
      set(this, "2KA", r3);
    };
    write(clip, "-UHXC", r0);
    set(r0, "__name__", ["-UHXC"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "1ll a", function f5() {
      return amount(get(this, "9]A")) < amount(get(this, "2KA"));
    });
    set(r1, "2KA", null);
    set(r1, "9]A", null);
    set(r1, "7Y-7", function f6() {
      let t1;
      t1 = get(this, "9]A");
      set(this, "9]A", +amount(get(this, "9]A")) + 1);
      return t1;
    });
    r1 = create(read(clip, "Object"));
    write(clip, " D(1", r1);
    r2 = get(read(clip, "_global"), " D(1");
    t13 = namesOf(r2);
    s0 = t13;
    while ((r0 = s0.pop()) !== null) {
      turn();
      set(r1, r0, get(r2, r0));
    }
    r0 = function f7(r2) {
      let v1_K;
      v1_K = this;
      set(this, "*B", call(read(clip, "_global"), "setInterval", function f8() {
        call(v1_K, ";LI");
      }, r2));
    };
    set(read(clip, " D(1"), "{-kxL", r0);
    set(r0, "__name__", [" D(1", "{-kxL"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r0, "+TOS,(", function f9(v2, v3_5U4B) {
      return function f10() {
        let v4;
        v4 = create(get(read(clip, " D(1"), "{-kxL"), v3_5U4B);
        set(v4, ";LI", function f11() {
          call(v4, "stop");
          callValue(v2);
        });
      };
    });
    set(r0, "0{lc4", function f12(r2, r3) {
      let s1;
      call(get(get(read(clip, " D(1"), "{-kxL"), "-_d +"), "push", r2);
      if (r3 == null) {
        s1 = 0;
      } else {
        s1 = r3;
      }
      callValue(call(get(read(clip, " D(1"), "{-kxL"), "+TOS,(", function f13() {
        callValue(call(get(get(read(clip, " D(1"), "{-kxL"), "-_d +"), "shift"));
      }, s1));
    });
    set(r0, "7MX}5", function f14() {
      return amount(call(get(read(clip, "[8X6+"), "1ni"), "6{1o=(")) / 1000;
    });
    set(r1, "*B", null);
    set(r1, ";LI", function f15() {
    });
    set(r1, "stop", function f16() {
      if (get(this, "*B") != null) {
        call(read(clip, "_global"), "clearInterval", get(this, "*B"));
        set(this, "*B", null);
      } else {
        return undefined;
      }
    });
    r0 = function f17(r2) {
      let r0;
      set(this, "+-(0", r2);
      set(this, ",q(", create(read(clip, "Array")));
      set(this, "9oK", create(read(clip, "Array")));
      set(get(this, "9oK"), get(read(clip, "0vWVG"), "0("), create(read(clip, "Array")));
      set(get(get(this, "9oK"), get(read(clip, "0vWVG"), "0(")), get(read(clip, "0vWVG"), "0("), create(read(clip, "{02X"), get(this, "+-(0"), get(read(clip, "0vWVG"), "0("), get(read(clip, "0vWVG"), "0("), get(read(clip, "]iWA=("), "2Z4i*")));
      r0 = amount(get(read(clip, "0vWVG"), "0(")) - 3;
      set(this, "9I56", r0);
      set(this, "8I56", r0);
      r0 = add(get(read(clip, "0vWVG"), "0("), 3);
      set(this, "+j 6", r0);
      set(this, "*j 6", r0);
    };
    write(clip, "0vWVG", r0);
    set(r0, "__name__", ["0vWVG"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, ",q(", null);
    set(r1, "}K5KI(", function f18(r2, r3) {
      let r4, t1, s0;
      r4 = call(this, ";_4,,", r2, r3);
      t1 = get(r4, "((") == r2;
      s0 = t1;
      if (t1) {
        s0 = get(r4, ")(") == r3;
      }
      return s0;
    });
    set(r1, "994N=(", function f19() {
      let r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, s0, t1, t2, t3, t4;
      r2 = null;
      r3 = 0;
      r4 = get(read(clip, "0vWVG"), "{u");
      while (amount(r3) < amount(r4)) {
        turn();
        r5 = r3;
        r3 = +amount(r3) + 1;
        if (get(get(this, "9oK"), r5) != null) {
          r6 = 0;
          r7 = null;
          r8 = 0;
          r9 = get(read(clip, "0vWVG"), "{u");
          while (amount(r8) < amount(r9)) {
            turn();
            r10 = r8;
            r8 = +amount(r8) + 1;
            r11 = get(get(get(get(this, "9oK"), r5), r10), "=X54");
            if (r11 == r7) {
              r6 = +amount(r6) + 1;
            } else {
              s0 = r7 != null;
              if (r7 != null) {
                s0 = !(amount(r6) < 4);
              }
              if (s0) {
                r2 = { "4": r7, "7": r6, "((": r5, ")(": amount(r10) - 4, "1": false };
              } else {
                s0 = r6 == 3;
                if (r6 == 3) {
                  s0 = r2 == null;
                  if (r2 == null) {
                    t3 = r7 == get(read(clip, "]iWA=("), "{GisG");
                    s0 = t3;
                    if (t3) {
                      t4 = call(this, "}K5KI(", r5, r10);
                      s0 = t4;
                      if (!t4) {
                        s0 = call(this, "}K5KI(", r5, amount(r10) - 4);
                      }
                    }
                  }
                }
                if (s0) {
                  r2 = { "4": r7, "7": r6, "((": r5, ")(": amount(r10) - 3, "1": false };
                }
              }
              r6 = 1;
              r7 = r11;
            }
          }
        }
      }
      r3 = 0;
      r4 = get(read(clip, "0vWVG"), "{u");
      while (amount(r3) < amount(r4)) {
        turn();
        r5 = r3;
        r3 = +amount(r3) + 1;
        r6 = 0;
        r7 = null;
        r8 = 0;
        r9 = get(read(clip, "0vWVG"), "{u");
        while (amount(r8) < amount(r9)) {
          turn();
          r10 = r8;
          r8 = +amount(r8) + 1;
          r11 = get(get(get(get(this, "9oK"), r10), r5), "=X54");
          if (r11 == r7) {
            r6 = +amount(r6) + 1;
          } else {
            s0 = r7 != null;
            if (r7 != null) {
              s0 = !(amount(r6) < 4);
            }
            if (s0) {
              r2 = { "4": r7, "7": r6, "((": amount(r10) - 4, ")(": r5, "1": true };
            } else {
              s0 = r6 == 3;
              if (r6 == 3) {
                s0 = r2 == null;
                if (r2 == null) {
                  t1 = r7 == get(read(clip, "]iWA=("), "{GisG");
                  s0 = t1;
                  if (t1) {
                    t2 = call(this, "}K5KI(", r10, r5);
                    s0 = t2;
                    if (!t2) {
                      s0 = call(this, "}K5KI(", amount(r10) - 4, r5);
                    }
                  }
                }
              }
              if (s0) {
                r2 = { "4": r7, "7": r6, "((": amount(r10) - 3, ")(": r5, "1": true };
              }
            }
            r6 = 1;
            r7 = r11;
          }
        }
      }
      return r2;
    });
    set(r1, "+-(0", null);
    set(r1, ";_4,,", function f20(r2, r3) {
      if (call(this, "-Ppj[", r2, r3, 1)) {
        return { "((": r2, ")(": r3, "{2": 1, "}2": 0 };
      } else if (call(this, "-Ppj[", r2, r3, -1)) {
        return { "((": r2, ")(": r3, "{2": -1, "}2": 0 };
      } else if (call(this, ",Ppj[", r2, r3, 1)) {
        return { "((": r2, ")(": r3, "{2": 0, "}2": 1 };
      } else if (call(this, ",Ppj[", r2, r3, -1)) {
        return { "((": r2, ")(": r3, "{2": 0, "}2": -1 };
      } else {
        return null;
      }
    });
    set(r1, "-Ppj[", function f21(r2, r3, r4) {
      let s0;
      if (get(get(get(this, "9oK"), amount(r2) - amount(r4)), r3) != null) {
        while (get(get(get(this, "9oK"), r2), r3) == null) {
          turn();
          r2 = add(r2, r4);
          s0 = amount(r2) < 0;
          if (!(amount(r2) < 0)) {
            s0 = amount(r2) > amount(get(read(clip, "0vWVG"), "{u"));
          }
          if (s0) {
            return true;
          }
        }
        return false;
      } else {
        return false;
      }
    });
    set(r1, ",Ppj[", function f22(r2, r3, r4) {
      let s0;
      if (get(get(get(this, "9oK"), r2), amount(r3) - amount(r4)) != null) {
        while (get(get(get(this, "9oK"), r2), r3) == null) {
          turn();
          r3 = add(r3, r4);
          s0 = amount(r3) < 0;
          if (!(amount(r3) < 0)) {
            s0 = amount(r3) > amount(get(read(clip, "0vWVG"), "{u"));
          }
          if (s0) {
            return true;
          }
        }
        return false;
      } else {
        return false;
      }
    });
    set(r1, "*j 6", null);
    set(r1, "+j 6", null);
    set(r1, "8I56", null);
    set(r1, "9I56", null);
    set(r1, "7NJ", function f23(r2, r3, r4) {
      let s0, r5;
      if (get(get(this, "9oK"), r2) == null) {
        set(get(this, "9oK"), r2, create(read(clip, "Array")));
      }
      if (r4) {
        s0 = get(read(clip, "]iWA=("), "0 ybJ");
      } else {
        s0 = get(read(clip, "]iWA=("), "{GisG");
      }
      r5 = create(read(clip, "{02X"), get(this, "+-(0"), r2, r3, s0);
      call(get(this, ",q("), "push", r5);
      set(get(get(this, "9oK"), r2), r3, r5);
      if (amount(r2) < amount(get(this, "8I56"))) {
        set(this, "8I56", r2);
      } else if (amount(r2) > amount(get(this, "*j 6"))) {
        set(this, "*j 6", r2);
      }
      if (amount(r3) < amount(get(this, "9I56"))) {
        set(this, "9I56", r3);
      } else if (amount(r3) > amount(get(this, "+j 6"))) {
        set(this, "+j 6", r3);
      }
      return r5;
    });
    set(r1, "9oK", null);
    r0 = create(read(clip, "Object"));
    write(clip, "]iWA=(", r0);
    set(r0, "__ename__", ["]iWA=("]);
    set(r0, "__constructs__", ["PNeutral", "PMine", "POther"]);
    t14 = ["0 ybJ", 1];
    set(t14, "__enum__", r0);
    set(t14, "toString", read(clip, ")PVyX"));
    set(r0, "0 ybJ", t14);
    t15 = ["2Z4i*", 0];
    set(t15, "__enum__", r0);
    set(t15, "toString", read(clip, ")PVyX"));
    set(r0, "2Z4i*", t15);
    t16 = ["{GisG", 2];
    set(t16, "__enum__", r0);
    set(t16, "toString", read(clip, ")PVyX"));
    set(r0, "{GisG", t16);
    r0 = function f24(r2, r3, r4, r5) {
      let r6, s0;
      set(this, "+-(0", r2);
      set(this, "}J", call(get(get(this, "+-(0"), "]}lAm"), "*=_p_", "pion", get(read(clip, "=(,aA"), " k)h]")));
      set(this, "=X54", r5);
      r6 = r5;
      if (r6 == get(read(clip, "]iWA=("), "2Z4i*")) {
        s0 = 1;
      } else if (r6 == get(read(clip, "]iWA=("), "0 ybJ")) {
        if (get(get(this, "+-(0"), "5qt3+")) {
          s0 = 2;
        } else {
          s0 = 3;
        }
      } else if (r6 == get(read(clip, "]iWA=("), "{GisG")) {
        if (get(get(this, "+-(0"), "5qt3+")) {
          s0 = 3;
        } else {
          s0 = 2;
        }
      } else {
        s0 = null;
      }
      call(get(this, "}J"), "gotoAndStop", s0);
      call(this, "(j;o7", r3, r4);
    };
    write(clip, "{02X", r0);
    set(r0, "__name__", ["{02X"]);
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "46X6+", null);
    set(r1, "+-(0", null);
    set(r1, "1U;0", null);
    set(r1, ")0o(b", function f25() {
      set(this, "1U;0", create(get(get(read(clip, "[8X6+"), "3[4k{"), "GlowFilter"), 16777215, 50, 2, 2, 10));
      set(this, "46X6+", call(get(get(this, "+-(0"), "]}lAm"), "*=_p_", "flare", 2));
      set(this, "5U4B", 0);
      set(get(this, "}J"), "_alpha", 80);
      set(get(this, "}J"), "filters", [get(this, "1U;0")]);
    });
    set(r1, "=X54", null);
    set(r1, "5W_C2", function f26() {
      let r2, r3;
      r2 = create(get(read(clip, " D(1"), "{-kxL"), 1000);
      r3 = this;
      set(r2, ";LI", callValue(read(clip, "]6=8H("), "0POpX", this));
    });
    set(r1, "}J", null);
    set(r1, "(As7K", function f27(r2, r3) {
      set(this, "((", r2);
      set(this, ")(", r3);
      call(get(get(this, "+-(0"), "9P-r"), "remove", this);
      call(get(get(this, "+-(0"), "9P-r"), "push", this);
    });
    set(r1, "0;*y6(", null);
    set(r1, "0POpX", function f28() {
      call(get(get(get(this, "}J"), "0tJ"), "0tJ"), "play");
    });
    set(r1, "(j;o7", function f29(r2, r3) {
      set(this, "((", r2);
      set(this, ")(", r3);
      set(get(this, "}J"), "_x", amount(r2) * amount(get(read(clip, "=(,aA"), "-Wa[")));
      set(get(this, "}J"), "_y", amount(r3) * amount(get(read(clip, "=(,aA"), "-Wa[")));
    });
    set(r1, "5U4B", null);
    set(r1, "87vE7(", function f30() {
      let r2, r3, r4;
      r2 = amount(get(this, "((")) * amount(get(read(clip, "=(,aA"), "-Wa["));
      r3 = amount(get(this, ")(")) * amount(get(read(clip, "=(,aA"), "-Wa["));
      r4 = call(read(clip, "Math"), "pow", 0.6, get(get(read(clip, "9K"), "{-kxL"), "-V;B"));
      set(get(this, "}J"), "_x", amount(get(get(this, "}J"), "_x")) * amount(r4) + (1 - amount(r4)) * amount(r2));
      set(get(this, "}J"), "_y", amount(get(get(this, "}J"), "_y")) * amount(r4) + (1 - amount(r4)) * amount(r3));
      if (amount(add(call(read(clip, "Math"), "abs", amount(get(get(this, "}J"), "_x")) - amount(r2)), call(read(clip, "Math"), "abs", amount(get(get(this, "}J"), "_y")) - amount(r3)))) < 2) {
        set(get(this, "}J"), "_x", r2);
        set(get(this, "}J"), "_y", r3);
        call(this, "0;*y6(");
        return false;
      } else {
        return true;
      }
    });
    set(r1, "3]v4n", function f31(r2) {
      let t1, t2, t3, t4, r0, r3, r4, r5;
      set(this, "5U4B", add(get(this, "5U4B"), get(get(read(clip, "9K"), "{-kxL"), "-V;B")));
      t1 = get(this, "1U;0");
      t2 = get(this, "1U;0");
      t3 = call(read(clip, "Math"), "sin", amount(get(this, "5U4B")) / 10);
      t4 = read(clip, "Math");
      r0 = 2 + amount(call(t4, "abs", t3)) * 5;
      set(t2, "blurY", r0);
      set(t1, "blurX", r0);
      set(get(this, "46X6+"), "_x", get(get(this, "}J"), "_x"));
      set(get(this, "46X6+"), "_y", get(get(this, "}J"), "_y"));
      r3 = amount(r2) * 180 / amount(get(read(clip, "Math"), "PI"));
      r4 = get(get(this, "46X6+"), "_rotation");
      if (amount(r3) < 0) {
        r3 = add(r3, 360);
      }
      if (amount(r4) < 0) {
        r4 = add(r4, 360);
      }
      r5 = amount(r3) - amount(r4);
      if (amount(r5) < 0) {
        r5 = add(r5, 360);
      }
      if (amount(r5) > 180) {
        r4 = amount(r4) - 20 * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B"));
        if (amount(r4) < amount(r3)) {
          r4 = r3;
        }
      } else {
        r4 = add(r4, 20 * amount(get(get(read(clip, "9K"), "{-kxL"), "-V;B")));
        if (amount(r4) > amount(r3)) {
          r4 = r3;
        }
      }
      set(get(this, "46X6+"), "_rotation", r4);
      set(get(this, "}J"), "filters", [get(this, "1U;0")]);
    });
    set(r1, "=qpLa", function f32(r2) {
      set(get(this, "}J"), "_visible", r2);
      set(get(this, "46X6+"), "_visible", r2);
    });
    set(r1, "((", null);
    set(r1, ")(", null);
    r0 = create(read(clip, "Object"));
    write(clip, "[Zk", r0);
    set(r0, "__ename__", ["[Zk"]);
    set(r0, "__constructs__", ["Init", "Set"]);
    t17 = ["-5;Q", 0];
    set(t17, "__enum__", r0);
    set(t17, "toString", read(clip, ")PVyX"));
    set(r0, "-5;Q", t17);
    set(r0, "]1t", function f33(r2, r3, r4, r5) {
      let t1;
      t1 = ["]1t", 1, r2, r3, r4, r5];
      set(t1, "__enum__", this);
      set(t1, "toString", read(clip, ")PVyX"));
      return t1;
    });
    r0 = function f34(r2) {
      let r0, t1, r3;
      set(this, "-iB=", r2);
      set(this, " CgyI", create(get(read(clip, "9K"), "+7U K"), get(this, "-iB=")));
      set(this, "58rO6", call(get(this, " CgyI"), "18wU*", 1));
      set(this, "]}lAm", create(get(read(clip, "9K"), "+7U K"), get(this, "58rO6")));
      set(this, ";+", call(get(this, " CgyI"), "*=_p_", "bg", 0));
      r0 = 150;
      t1 = get(this, ";+");
      set(get(this, ";+"), "_y", 150);
      set(t1, "_x", r0);
      set(this, "4]ms3", call(get(this, " CgyI"), "*=_p_", "plan1", 0));
      set(this, "5]ms3", call(get(this, " CgyI"), "*=_p_", "plan2", 0));
      set(this, "+JP", call(get(this, " CgyI"), "*=_p_", "web", 0));
      set(this, "+Y", amount(get(read(clip, "=(,aA"), "0(")) * amount(get(read(clip, "=(,aA"), "-Wa[")));
      set(this, ",Y", amount(get(read(clip, "=(,aA"), "0(")) * amount(get(read(clip, "=(,aA"), "-Wa[")));
      set(this, "=HU11", create(read(clip, "0vWVG"), this));
      set(this, "9P-r", create(read(clip, "Array")));
      set(this, "8+C5", true);
      call(this, "0D 6");
      call(read(clip, "}-VbH"), "5nwDR", false);
      r3 = create(get(read(clip, " D(1"), "{-kxL"), 5000);
      set(r3, ";LI", callValue(read(clip, "]6=8H("), "1=hnJ(", this));
    };
    write(clip, "44{N", r0);
    set(r0, "__name__", ["44{N"]);
    set(r0, "__interfaces__", [read(clip, "7Pm20(")]);
    implement(r0, read(clip, "7Pm20("));
    r1 = get(r0, "prototype");
    set(r1, "__class__", r0);
    set(r1, "9P-r", null);
    set(r1, ";+", null);
    set(r1, "4zkrA(", null);
    set(r1, "]}lAm", null);
    set(r1, "8q0", null);
    set(r1, "5qt3+", null);
    set(r1, ";6aj0(", function f35() {
      return get(read(clip, "[Zk"), "-5;Q");
    });
    set(r1, "=HU11", null);
    set(r1, "8+C5", null);
    set(r1, "0D 6", function f36() {
      let r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13, t1, t2, r14, r0;
      r2 = (amount(get(get(this, "=HU11"), "*j 6")) - amount(get(get(this, "=HU11"), "8I56")) - 4) * amount(get(read(clip, "=(,aA"), "-Wa["));
      r3 = (amount(get(get(this, "=HU11"), "+j 6")) - amount(get(get(this, "=HU11"), "9I56")) - 4) * amount(get(read(clip, "=(,aA"), "-Wa["));
      r4 = amount(add(get(get(this, "=HU11"), "8I56"), get(get(this, "=HU11"), "*j 6"))) / 2 * amount(get(read(clip, "=(,aA"), "-Wa["));
      r5 = amount(add(get(get(this, "=HU11"), "9I56"), get(get(this, "=HU11"), "+j 6"))) / 2 * amount(get(read(clip, "=(,aA"), "-Wa["));
      r6 = add((amount(get(get(this, "-iB="), "_xmouse")) / 300 - 0.5) * amount(r2), r4);
      r7 = add((amount(get(get(this, "-iB="), "_ymouse")) / 300 - 0.5) * amount(r3), r5);
      if (get(this, "+Q}B]") != null) {
        r6 = amount(get(get(this, "+Q}B]"), "((")) * amount(get(read(clip, "=(,aA"), "-Wa["));
        r7 = amount(get(get(this, "+Q}B]"), ")(")) * amount(get(read(clip, "=(,aA"), "-Wa["));
      }
      r8 = call(read(clip, "Math"), "pow", 0.5, get(get(read(clip, "9K"), "{-kxL"), "-V;B"));
      set(this, "+Y", amount(get(this, "+Y")) * amount(r8) + (1 - amount(r8)) * amount(r6));
      set(this, ",Y", amount(get(this, ",Y")) * amount(r8) + (1 - amount(r8)) * amount(r7));
      set(get(this, "58rO6"), "_x", 0 - amount(get(this, "+Y")) + 150);
      set(get(this, "58rO6"), "_y", 0 - amount(get(this, ",Y")) + 150);
      call(this, ",qE", get(this, "4]ms3"), 300, 0.5);
      call(this, ",qE", get(this, "5]ms3"), 300, 0.7);
      call(this, ",qE", get(this, "+JP"), 800, 1);
      r9 = 0;
      while (amount(r9) < amount(get(get(this, "9P-r"), "length"))) {
        turn();
        if (call(get(get(this, "9P-r"), r9), "87vE7(")) {
          r9 = +amount(r9) + 1;
        } else {
          call(get(this, "9P-r"), "splice", r9, 1);
        }
      }
      set(this, "4AF", null);
      if (!get(this, "8+C5")) {
        r10 = call(read(clip, "3Wt"), "9n6", amount(get(get(this, "58rO6"), "_xmouse")) / amount(get(read(clip, "=(,aA"), "-Wa[")) + 0.5);
        r11 = call(read(clip, "3Wt"), "9n6", amount(get(get(this, "58rO6"), "_ymouse")) / amount(get(read(clip, "=(,aA"), "-Wa[")) + 0.5);
        r12 = 0;
        r13 = 5;
        while (amount(r12) < amount(r13)) {
          turn();
          r14 = r12;
          r12 = +amount(r12) + 1;
          r0 = call(get(this, "=HU11"), ";_4,,", amount(r10) - amount(r14), r11);
          set(this, "4AF", r0);
          if (r0 == null) {
            if (r14 != 0) {
              r0 = call(get(this, "=HU11"), ";_4,,", add(r10, r14), r11);
              set(this, "4AF", r0);
              if (r0 == null) {
                r0 = call(get(this, "=HU11"), ";_4,,", r10, amount(r11) - amount(r14));
                set(this, "4AF", r0);
                if (r0 == null) {
                  if (r14 != 0) {
                    r0 = call(get(this, "=HU11"), ";_4,,", r10, add(r11, r14));
                    set(this, "4AF", r0);
                    if (r0 != null) {
                      break;
                    }
                  }
                } else {
                  break;
                }
              } else {
                break;
              }
            }
          } else {
            break;
          }
        }
        call(get(this, "4zkrA("), "=qpLa", get(this, "4AF") != null);
        call(get(this, "4zkrA("), "(As7K", get(get(this, "4AF"), "(("), get(get(this, "4AF"), ")("));
        t1 = call(read(clip, "Math"), "atan2", 0 - amount(get(get(this, "4AF"), "}2")), 0 - amount(get(get(this, "4AF"), "{2")));
        t2 = get(this, "4zkrA(");
        call(t2, "3]v4n", t1);
      }
    });
    set(r1, "6*62}", function f37() {
      let r2, s0, r3, r4, r5, r6;
      r2 = call(get(this, "=HU11"), "994N=(");
      if (get(r2, "7") == 3) {
        call(read(clip, "}-VbH"), "+*[ W", "<b>Attention !</b>");
      } else {
        call(read(clip, "}-VbH"), "+*[ W", "");
        s0 = r2 != null;
        if (r2 != null) {
          s0 = !(amount(get(r2, "7")) < 4);
        }
        label1: {
          if (s0) {
            call(read(clip, "}-VbH"), "4[K{k", get(r2, "4") == get(read(clip, "]iWA=("), "0 ybJ"));
            set(this, "8q0", true);
            if (get(this, "+Q}B]") == null) {
              set(this, "+Q}B]", { "((": get(r2, "(("), ")(": get(r2, ")(") });
            }
            r3 = 0;
            r4 = get(r2, "7");
            for (;;) {
              turn();
              if (amount(r3) < amount(r4)) {
                r5 = r3;
                r3 = +amount(r3) + 1;
                r6 = get(get(get(get(this, "=HU11"), "9oK"), get(r2, "((")), get(r2, ")("));
                call(r6, "5W_C2");
                if (get(r2, "1")) {
                  set(r2, "((", +amount(get(r2, "((")) + 1);
                } else {
                  set(r2, ")(", +amount(get(r2, ")(")) + 1);
                }
              } else {
                break label1;
              }
            }
          }
        }
      }
      if (!get(this, "8q0")) {
        set(this, "+Q}B]", null);
      }
      call(read(clip, "}-VbH"), "5nwDR", false);
    });
    set(r1, "+oD9l", function f38(r2, r3) {
      let r4, r5, r6, r7, r8, r9, s0;
      r4 = r3;
      r5 = get(r4, 1);
      if (r5 === 0) {
        set(this, "5qt3+", r2);
        if (r2) {
          call(read(clip, "}-VbH"), "0UN5I", 59548, 14038794);
        } else {
          call(read(clip, "}-VbH"), "0UN5I", 14038794, 59548);
        }
        set(this, "4zkrA(", create(read(clip, "{02X"), this, get(read(clip, "=(,aA"), "0("), get(read(clip, "=(,aA"), "0("), get(read(clip, "]iWA=("), "0 ybJ")));
        call(get(this, "4zkrA("), ")0o(b");
        set(get(get(this, "4zkrA("), "}J"), "onRelease", callValue(read(clip, "]6=8H("), "24{{7(", this));
        call(get(this, "4zkrA("), "=qpLa", false);
      } else if (r5 === 1) {
        r5 = get(r4, 2);
        r6 = get(r4, 3);
        r7 = get(r4, 4);
        r8 = get(r4, 5);
        r9 = call(get(this, "=HU11"), "7NJ", r5, r6, r2);
        call(read(clip, "}-VbH"), "5nwDR", true);
        s0 = r2;
        if (r2) {
          s0 = call(read(clip, "}-VbH"), "+4Z+[");
        }
        if (s0) {
          call(get(this, "4zkrA("), "=qpLa", false);
          call(this, "6*62}");
        } else {
          call(r9, "(j;o7", add(amount(r7) * amount(get(read(clip, "=(,aA"), "0(")), get(read(clip, "=(,aA"), "0(")), add(amount(r8) * amount(get(read(clip, "=(,aA"), "0(")), get(read(clip, "=(,aA"), "0(")));
          call(r9, "(As7K", r5, r6);
          set(this, "+Q}B]", { "((": r5, ")(": r6 });
          set(r9, "0;*y6(", callValue(read(clip, "]6=8H("), "6*62}", this));
        }
      }
    });
    set(r1, "+Du}V", function f39() {
      call(this, "4fHu{");
    });
    set(r1, "4fHu{", function f40() {
      let t1, s0, s2;
      t1 = !call(read(clip, "}-VbH"), "4mok0");
      s0 = this;
      s2 = t1;
      if (!t1) {
        s2 = !call(read(clip, "}-VbH"), "+4Z+[");
      }
      set(s0, "8+C5", s2);
      if (get(this, "8q0")) {
        set(this, "8+C5", true);
      }
      call(get(this, "]}lAm"), "08M8", get(get(this, "4zkrA("), "}J"));
    });
    set(r1, "8Z[e,(", function f41(r2) {
      let t1, t2;
      t1 = callValue(read(clip, "]6=8H("), "7T4cF(", read(clip, "}-VbH"));
      t2 = get(read(clip, " D(1"), "{-kxL");
      callValue(call(t2, "+TOS,(", t1, 3000));
    });
    set(r1, ",qE", function f42(r2, r3, r4) {
      let r5, r6;
      r5 = amount(add(amount(call(read(clip, "3Wt"), "9n6", amount(get(this, "+Y")) * amount(r4) + amount(r3) / 2 - 18)) % amount(r3), r3)) % amount(r3);
      r6 = amount(add(amount(call(read(clip, "3Wt"), "9n6", amount(get(this, ",Y")) * amount(r4) + amount(r3) / 2 + 3)) % amount(r3), r3)) % amount(r3);
      set(r2, "_x", 0 - amount(r5));
      set(r2, "_y", 0 - amount(r6));
    });
    set(r1, "4]ms3", null);
    set(r1, "5]ms3", null);
    set(r1, "4AF", null);
    set(r1, "1=hnJ(", function f43() {
      call(get(get(get(this, "=HU11"), ",q("), call(read(clip, "3Wt"), "random", get(get(get(this, "=HU11"), ",q("), "length"))), "0POpX");
    });
    set(r1, "-iB=", null);
    set(r1, " CgyI", null);
    set(r1, "58rO6", null);
    set(r1, "24{{7(", function f44() {
      let t1, s0, t2, t3;
      t1 = get(this, "4AF") == null;
      s0 = t1;
      if (!t1) {
        s0 = get(this, "8+C5");
      }
      if (s0) {
        return undefined;
      } else {
        set(this, "8+C5", true);
        t2 = call(read(clip, "[Zk"), "]1t", get(get(this, "4AF"), "(("), get(get(this, "4AF"), ")("), get(get(this, "4AF"), "{2"), get(get(this, "4AF"), "}2"));
        t3 = read(clip, "}-VbH");
        call(t3, ";ptpb", t2);
      }
    });
    set(r1, "+Y", null);
    set(r1, ",Y", null);
    set(r1, "+Q}B]", null);
    set(r1, "+JP", null);
    r0 = get(read(clip, "[8X6+"), "7]AJ");
    call(r0, "__init", clip);
    set(r0, "__res", {});
    try {
      set(read(clip, "[8X6+"), "MovieClip", get(read(clip, "_global"), "MovieClip"));
      set(read(clip, "[8X6+"), "TextField", get(read(clip, "_global"), "TextField"));
      set(get(read(clip, "[8X6+"), "text"), "StyleSheet", get(get(read(clip, "_global"), "TextField"), "StyleSheet"));
      write(clip, "__eval", function f45(r2) {
        return read(clip, r2);
      });
      set(read(clip, "[8X6+"), "TextFormat", get(read(clip, "_global"), "TextFormat"));
      set(read(clip, "[8X6+"), "Stage", get(read(clip, "_global"), "Stage"));
      set(read(clip, "[8X6+"), "TextSnapshot", get(read(clip, "_global"), "TextSnapshot"));
      set(read(clip, "=(,aA"), " k)h]", 1);
      set(read(clip, "=(,aA"), "0(", 50);
      set(read(clip, "=(,aA"), "-Wa[", 30);
      set(get(read(clip, " D(1"), "{-kxL"), "-_d +", create(read(clip, "Array")));
      set(read(clip, "0vWVG"), "0(", get(read(clip, "=(,aA"), "0("));
      set(read(clip, "0vWVG"), "{u", amount(get(read(clip, "0vWVG"), "0(")) * 2);
    } catch (error) {
      r0 = caught(error);
      call(get(read(clip, "[8X6+"), "7]AJ"), "__exc", r0);
    }
  },
];
