// Généré depuis utopiz.swf par tools/flash-converter : ne pas modifier à la main.
export default ({
  add, amount, call, callValue, create, get, getProperty, namesOf, random, read, removeSprite, set, toText, turn, write,
}) => [
  // sprite 1, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 2, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 2, frame 5
  function (clip) {
    clip.stop();
  },
  // sprite 2, frame 22
  function (clip) {
    set(get(read(clip, "_parent"), "_parent"), "roll", true);
  },
  // sprite 7, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 11, frame 27
  function (clip) {
    clip.gotoAndStop(1);
    clip.play();
  },
  // sprite 12, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 15, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 20, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 26, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 26, frame 26
  function (clip) {
    clip.stop();
  },
  // sprite 29, frame 33
  function (clip) {
    clip.gotoAndStop(2);
    clip.play();
  },
  // sprite 35, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 44, frame 1
  function (clip) {
    write(clip, "compt", 3);
  },
  // sprite 44, frame 2
  function (clip) {
    write(clip, "compt", +amount(read(clip, "compt")) - 1);
  },
  // sprite 44, frame 4
  function (clip) {
    if (amount(read(clip, "compt")) > 0) {
      clip.gotoAndPlay(amount(getProperty(clip, "", 4)) - 2);
    } else {
      clip.gotoAndPlay(add(getProperty(clip, "", 4), 1));
    }
  },
  // sprite 66, frame 29
  function (clip) {
    clip.stop();
  },
  // sprite 144, frame 21
  function (clip) {
    clip.gotoAndStop("loop");
    clip.play();
  },
  // sprite 152, frame 16
  function (clip) {
    clip.stop();
  },
  // sprite 166, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 209, frame 24
  function (clip) {
    clip.gotoAndStop(16);
    clip.play();
  },
  // sprite 209, frame 45
  function (clip) {
    call(read(clip, "context"), "_pu_pushTheBlocks");
    removeSprite(clip, clip);
  },
  // sprite 229, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 232, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 232, frame 21
  function (clip) {
    clip.stop();
  },
  // sprite 285, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 301, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 313, frame 20
  function (clip) {
    clip.stop();
  },
  // sprite 318, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 340, frame 20
  function (clip) {
    clip.stop();
  },
  // sprite 346, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 352, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 362, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 405, frame 24
  function (clip) {
    clip.gotoAndStop(16);
    clip.play();
  },
  // sprite 452, frame 1
  function (clip) {
    clip.stop();
  },
  // sprite 452, frame 28
  function (clip) {
    clip.gotoAndStop(2);
    clip.play();
  },
  // sprite 461, frame 1
  function (clip) {
    write(clip, "aRot", random(10) - 5);
    write(clip, "bRot", random(10) - 5);
    write(clip, "cRot", random(10) - 5);
    write(clip, "dRot", random(10) - 5);
    write(clip, "eRot", random(10) - 5);
    write(clip, "fRot", random(10) - 5);
  },
  // sprite 461, frame 2
  function (clip) {
    set(read(clip, "a"), "_rotation", add(get(read(clip, "a"), "_rotation"), read(clip, "aRot")));
    set(read(clip, "b"), "_rotation", add(get(read(clip, "b"), "_rotation"), read(clip, "bRot")));
    set(read(clip, "c"), "_rotation", add(get(read(clip, "c"), "_rotation"), read(clip, "cRot")));
    set(read(clip, "d"), "_rotation", add(get(read(clip, "d"), "_rotation"), read(clip, "dRot")));
    set(read(clip, "e"), "_rotation", add(get(read(clip, "e"), "_rotation"), read(clip, "eRot")));
    set(read(clip, "f"), "_rotation", add(get(read(clip, "f"), "_rotation"), read(clip, "fRot")));
  },
  // sprite 461, frame 3
  function (clip) {
    clip.gotoAndPlay(amount(getProperty(clip, "", 4)) - 1);
  },
  // sprite 490, frame 1
  function (clip) {
    clip.stop();
  },
  // main, frame 1
  function (clip) {
    write(clip, "Utopiz_RunWithObfuscation", function f2(r2, r3, r4, r5) {
      let r0;
      r0 = r2;
      if (r0 === "MMApi.endTurn") {
        return call(get(read(clip, "_global"), "}-VbH"), ";ptpb", r3);
      } else if (r0 === "MMApi.gameOver") {
        return call(get(read(clip, "_global"), "}-VbH"), "7T4cF(");
      } else if (r0 === "MMApi.hasControl") {
        return call(get(read(clip, "_global"), "}-VbH"), "+4Z+[");
      } else if (r0 === "MMApi.isMyTurn") {
        return call(get(read(clip, "_global"), "}-VbH"), "4mok0");
      } else if (r0 === "MMApi.isReconnecting") {
        return call(get(read(clip, "_global"), "}-VbH"), "9UeAW");
      } else if (r0 === "MMApi.lockMessages") {
        return call(get(read(clip, "_global"), "}-VbH"), "5nwDR", r3);
      } else if (r0 === "MMApi.sendMessage") {
        return call(get(read(clip, "_global"), "}-VbH"), ",XIj,", r3);
      } else if (r0 === "MMApi.setColors") {
        return call(get(read(clip, "_global"), "}-VbH"), "0UN5I", r3, r4);
      } else if (r0 === "MMApi.setInfos") {
        return call(get(read(clip, "_global"), "}-VbH"), "+*[ W", r3);
      } else if (r0 === "MMApi.victory") {
        return call(get(read(clip, "_global"), "}-VbH"), "4[K{k", r3);
      } else if (r0 === "mt.DepthManager") {
        return create(get(get(read(clip, "_global"), "9K"), "+7U K"), r3);
      } else if (r0 === "mt.DepthManager.attach") {
        return call(r3, "*=_p_", r4, r5);
      } else if (r0 === "mt.DepthManager.over") {
        return call(r3, "08M8", r4);
      } else if (r0 === "mt.Timer.tmod") {
        return get(get(get(read(clip, "_global"), "9K"), "{-kxL"), "-V;B");
      } else {
        return null;
      }
    });
    write(clip, "List", function f3() {
      set(this, "array", []);
      set(this, "length", 0);
    });
    set(get(read(clip, "List"), "prototype"), "add", function f4(r2) {
      call(get(this, "array"), "push", r2);
      set(this, "length", get(get(this, "array"), "length"));
    });
    set(get(read(clip, "List"), "prototype"), "push", function f5(r2) {
      call(get(this, "array"), "unshift", r2);
      set(this, "length", get(get(this, "array"), "length"));
    });
    set(get(read(clip, "List"), "prototype"), "last", function f6() {
      if (amount(get(get(this, "array"), "length")) > 0) {
        return get(get(this, "array"), amount(get(get(this, "array"), "length")) - 1);
      } else {
        return null;
      }
    });
    set(get(read(clip, "List"), "prototype"), "remove", function f7(r2) {
      let r3, r4, r5, r6, s0;
      r3 = [];
      r4 = false;
      r5 = 0;
      while (amount(r5) < amount(get(get(this, "array"), "length"))) {
        turn();
        r6 = get(get(this, "array"), r5);
        s0 = !r4;
        if (!r4) {
          s0 = r6 === r2;
        }
        if (s0) {
          r4 = true;
        } else {
          call(r3, "push", r6);
        }
        r5 = +amount(r5) + 1;
      }
      if (r4) {
        set(this, "array", r3);
        set(this, "length", get(get(this, "array"), "length"));
      }
      return r4;
    });
    write(clip, "Msg", { "Init": function f8(r1) {
      return ["Init", 0, r1];
    }, "AddBlock": function f9(r1, r2) {
      return ["AddBlock", 1, r1, r2];
    }, "EndBlock": function f10(r1, r2) {
      return ["EndBlock", 2, r1, r2];
    } });
    write(clip, "BlockType", { "BAttack": function f11() {
      return ["BAttack", 0];
    }, "BDefense": function f12() {
      return ["BDefense", 1];
    }, "BBuilder": function f13() {
      return ["BBuilder", 2];
    }, "BSupply": function f14() {
      return ["BSupply", 3];
    } });
    write(clip, "Const", { "WIDTH": 300, "XSCALE": 100, "YSCALE": 100, "BLOCK_HEIGHT": 24, "MAXTURNS": 6, "DP_BG": 0, "DP_BLOCK": 1, "DP_CHOICEBAR": 2, "TURN_TOKENS": 2, "TURN_ACTIONS": 1, "COLOR1": 16108323, "COLOR2": 13003825, "getType": function f15(r1) {
      let r0;
      r0 = r1;
      if (r0 === 0) {
        return call(read(clip, "BlockType"), "BAttack");
      } else if (r0 === 1) {
        return call(read(clip, "BlockType"), "BDefense");
      } else if (r0 === 2) {
        return call(read(clip, "BlockType"), "BBuilder");
      } else if (r0 === 3) {
        return call(read(clip, "BlockType"), "BSupply");
      } else {
        return null;
      }
    } });
    set(clip, "44{N", function f16(r2) {
      set(this, "dm", undefined);
      set(this, "anim", undefined);
      set(this, "team", undefined);
      set(this, "root", undefined);
      set(this, "sky", undefined);
      set(this, "ground", undefined);
      set(this, "hill", undefined);
      set(this, "myTower", undefined);
      set(this, "oppTower", undefined);
      set(this, "leftBase", undefined);
      set(this, "rightBase", undefined);
      set(this, "choiceBar", undefined);
      set(this, "maxTurns", undefined);
      set(this, "currentTurn", undefined);
      call(this, "_new", r2);
    });
    set(get(get(clip, "44{N"), "prototype"), "_new", function f17(r2) {
      set(this, "anim", create(read(clip, "List")));
      set(this, "dm", callValue(read(clip, "Utopiz_RunWithObfuscation"), "mt.DepthManager", r2));
      set(this, "maxTurns", get(read(clip, "Const"), "MAXTURNS"));
      set(this, "currentTurn", 1);
      set(this, "sky", callValue(read(clip, "Utopiz_RunWithObfuscation"), "mt.DepthManager.attach", get(this, "dm"), "UIGame", get(read(clip, "Const"), "DP_BG")));
      set(get(this, "sky"), "_xscale", amount(get(read(clip, "Const"), "WIDTH")) / amount(get(get(this, "sky"), "_width")) * 100);
      set(get(this, "sky"), "_yscale", amount(get(read(clip, "Const"), "WIDTH")) / amount(get(get(this, "sky"), "_height")) * 100);
      set(read(clip, "Const"), "XSCALE", get(get(this, "sky"), "_xscale"));
      set(read(clip, "Const"), "YSCALE", get(get(this, "sky"), "_yscale"));
      set(this, "hill", callValue(read(clip, "Utopiz_RunWithObfuscation"), "mt.DepthManager.attach", get(this, "dm"), "colline", get(read(clip, "Const"), "DP_BG")));
      set(get(this, "hill"), "_xscale", get(read(clip, "Const"), "XSCALE"));
      set(get(this, "hill"), "_yscale", get(read(clip, "Const"), "YSCALE"));
      set(get(this, "hill"), "_y", amount(get(read(clip, "Const"), "WIDTH")) - amount(get(get(this, "hill"), "_height")));
      set(this, "ground", callValue(read(clip, "Utopiz_RunWithObfuscation"), "mt.DepthManager.attach", get(this, "dm"), "ground", get(read(clip, "Const"), "DP_BG")));
      set(get(this, "ground"), "_xscale", get(read(clip, "Const"), "XSCALE"));
      set(get(this, "ground"), "_yscale", get(read(clip, "Const"), "YSCALE"));
      set(get(this, "ground"), "_y", 94);
      set(this, "choiceBar", create(read(clip, "ChoiceBar"), this));
      callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.lockMessages", false);
    });
    set(get(get(clip, "44{N"), "prototype"), ";6aj0(", function f18() {
      return call(read(clip, "Msg"), "Init", true);
    });
    set(get(get(clip, "44{N"), "prototype"), "0D 6", function f19() {
      let t1, s0, r2, t2, r0, r3, r4;
      if (amount(get(get(this, "anim"), "length")) > 0) {
        r2 = [];
        t2 = namesOf(get(get(this, "anim"), "array"));
        s0 = t2;
        while ((r0 = s0.pop()) !== null) {
          turn();
          r3 = r0;
          r4 = get(get(get(this, "anim"), "array"), r3);
          if (call(r4, "play")) {
            call(r4, "onEnd");
            call(r2, "push", r4);
          }
        }
        while (amount(get(r2, "length")) > 0) {
          turn();
          r4 = get(r2, amount(get(r2, "length")) - 1);
          call(get(this, "anim"), "remove", r4);
          set(r2, "length", amount(get(r2, "length")) - 1);
        }
        return undefined;
      } else {
        t1 = !callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.isMyTurn");
        s0 = t1;
        if (!t1) {
          s0 = !callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.hasControl");
        }
        if (s0) {
          return undefined;
        } else {
          call(get(this, "myTower"), "unLock");
        }
      }
    });
    set(get(get(clip, "44{N"), "prototype"), "onBlockChoosed", function f20(r2, r3) {
      let t1, s0;
      callValue(read(clip, "JSTrace"), "Game.onBlockChoosed");
      set(get(this, "myTower"), "expectedCost", add(get(get(this, "myTower"), "expectedCost"), call(read(clip, "Block"), "getCost", r2)));
      set(get(this, "myTower"), "availableActions", amount(get(get(this, "myTower"), "availableActions")) - 1);
      t1 = call(get(this, "myTower"), "getBudget") == 0;
      s0 = t1;
      if (!t1) {
        s0 = call(get(this, "myTower"), "getRemainingActions") == 0;
      }
      if (s0) {
        callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.endTurn", call(read(clip, "Msg"), "EndBlock", r2, r3));
        return undefined;
      } else {
        callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.sendMessage", call(read(clip, "Msg"), "AddBlock", r2, r3));
      }
    });
    set(get(get(clip, "44{N"), "prototype"), "+oD9l", function f21(r2, r3) {
      let v1_that, r0, r5, r6, r4;
      r0 = get(r3, 0);
      if (r0 === "Init") {
        r4 = get(r3, 2);
        if (r4 == true) {
          set(this, "team", !r2);
          if (get(this, "team")) {
            callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.setColors", get(read(clip, "Const"), "COLOR1"), get(read(clip, "Const"), "COLOR2"));
          } else {
            callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.setColors", get(read(clip, "Const"), "COLOR2"), get(read(clip, "Const"), "COLOR1"));
          }
          if (callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.isMyTurn")) {
            set(this, "myTower", create(read(clip, "Tower"), this, 104, 240, true));
            set(this, "oppTower", create(read(clip, "Tower"), this, 200, 240, false));
          } else {
            set(this, "myTower", create(read(clip, "Tower"), this, 200, 240, false));
            set(this, "oppTower", create(read(clip, "Tower"), this, 104, 240, true));
          }
          call(this, "updateScore");
        }
      } else if (r0 === "AddBlock") {
        v1_that = this;
        r5 = get(r3, 2);
        r6 = get(r3, 3);
        callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.lockMessages", true);
        if (callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.isMyTurn")) {
          set(get(this, "myTower"), "tokens", amount(get(get(this, "myTower"), "tokens")) - amount(get(get(this, "myTower"), "expectedCost")));
          callValue(read(clip, "JSTrace"), "Tokens : " + toText(get(get(this, "myTower"), "tokens")));
          call(get(this, "myTower"), "addBlock", r5, r6, function f25() {
            call(v1_that, "onBlockAdded");
          });
          call(get(this, "myTower"), "lock");
        } else {
          call(get(this, "oppTower"), "addBlock", r5, r6, function f24() {
            call(v1_that, "onBlockAdded");
          });
        }
      } else if (r0 === "EndBlock") {
        v1_that = this;
        r5 = get(r3, 2);
        r6 = get(r3, 3);
        callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.lockMessages", true);
        if (r2) {
          set(get(this, "myTower"), "tokens", amount(get(get(this, "myTower"), "tokens")) - amount(get(get(this, "myTower"), "expectedCost")));
          call(get(this, "myTower"), "updateAvailableTokens");
          call(get(this, "myTower"), "updateActionsCount");
          call(get(this, "myTower"), "addBlock", r5, r6, function f23() {
            call(v1_that, "resolveConflict");
          });
          call(get(this, "myTower"), "lock");
        } else {
          call(get(this, "oppTower"), "addBlock", r5, r6, function f22() {
            call(v1_that, "resolveConflict");
          });
        }
      }
    });
    set(get(get(clip, "44{N"), "prototype"), "4fHu{", function f26() {
      let t1, s0;
      call(this, "updateScore");
      t1 = !callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.hasControl");
      s0 = t1;
      if (!t1) {
        s0 = callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.isReconnecting");
      }
      if (s0) {
        return undefined;
      } else callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.isMyTurn");
    });
    set(get(get(clip, "44{N"), "prototype"), "updateScore", function f27() {
      let r2, t1, s0, s1;
      r2 = "";
      r2 = toText(r2) + ("<div class=\"score0\">" + toText(call(get(this, "myTower"), "getCount")) + "</div>");
      r2 = toText(r2) + ("<div class=\"score1\">" + toText(call(get(this, "oppTower"), "getCount")) + "</div>");
      r2 = toText(r2) + "<p>";
      t1 = callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.hasControl");
      s0 = t1;
      if (t1) {
        s0 = !callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.isReconnecting");
      }
      if (s0) {
        s0 = r2;
        if (callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.isMyTurn")) {
          s1 = "A vous de jouer , $me !";
        } else {
          s1 = "Tour de votre adversaire : $other";
        }
        r2 = add(s0, s1);
      }
      r2 = toText(r2) + "</p>";
      callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.setInfos", r2);
    });
    set(get(get(clip, "44{N"), "prototype"), "checkVictory", function f28() {
    });
    set(get(get(clip, "44{N"), "prototype"), "victory", function f29(r1) {
      callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.victory", r1);
    });
    set(get(get(clip, "44{N"), "prototype"), "8Z[e,(", function f30(r2) {
      callValue(read(clip, "setTimeout"), get(this, "onGameOver"), 2000);
    });
    set(get(get(clip, "44{N"), "prototype"), "onGameOver", function f31() {
      callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.gameOver");
      call(this, "clean");
    });
    set(get(get(clip, "44{N"), "prototype"), "{+Sn=", function f32() {
    });
    set(get(get(clip, "44{N"), "prototype"), "clean", function f33() {
      call(get(this, "sky"), "removeMovieClip");
      call(get(this, "ground"), "removeMovieClip");
      call(get(this, "hill"), "removeMovieClip");
      call(get(this, "choiceBar"), "clean");
    });
    set(get(get(clip, "44{N"), "prototype"), "resolveConflict", function f34() {
      callValue(read(clip, "JSTrace"), "Game.resolveConflict");
      if (callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.isMyTurn")) {
        call(get(this, "myTower"), "unLock");
      }
      callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.lockMessages", false);
    });
    set(get(get(clip, "44{N"), "prototype"), "onBlockAdded", function f35() {
      callValue(read(clip, "JSTrace"), "Game.onBlockAdded");
      if (callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.isMyTurn")) {
        call(get(this, "myTower"), "unLock");
      }
      callValue(read(clip, "Utopiz_RunWithObfuscation"), "MMApi.lockMessages", false);
    });
    set(get(get(clip, "44{N"), "prototype"), "displayChoiceBar", function f36(r2, r3, r4) {
      let t1, t2;
      t1 = call(get(this, "myTower"), "getBudget");
      t2 = get(this, "choiceBar");
      call(t2, "show", r2, r3, r4, t1);
    });
    set(get(get(clip, "44{N"), "prototype"), "hideChoiceBar", function f37() {
      call(get(this, "choiceBar"), "hide");
    });
    write(clip, "Tower", function f38(r2, r3, r4, r5) {
      set(this, "game", undefined);
      set(this, "socle", undefined);
      set(this, "firstBlock", undefined);
      set(this, "baseX", undefined);
      set(this, "baseY", undefined);
      set(this, "blocks", undefined);
      set(this, "_lock", undefined);
      set(this, "isLeftTower", undefined);
      set(this, "tokens", undefined);
      set(this, "availableActions", undefined);
      set(this, "expectedCost", undefined);
      call(this, "_new", r2, r3, r4, r5);
    });
    set(get(read(clip, "Tower"), "prototype"), "_new", function f39(r2, r3, r4, r5) {
      let v2_that, s0, s2;
      v2_that = this;
      set(this, "availableActions", get(read(clip, "Const"), "TURN_ACTIONS"));
      set(this, "tokens", get(read(clip, "Const"), "TURN_TOKENS"));
      set(this, "expectedCost", 0);
      set(this, "baseX", r3);
      set(this, "baseY", r4);
      set(this, "game", r2);
      set(this, "isLeftTower", r5);
      set(this, "blocks", create(read(clip, "List")));
      set(this, "_lock", true);
      set(this, "firstBlock", callValue(read(clip, "Utopiz_RunWithObfuscation"), "mt.DepthManager.attach", get(get(this, "game"), "dm"), "emptyBlock", get(read(clip, "Const"), "DP_BG")));
      s0 = get(this, "firstBlock");
      if (get(this, "isLeftTower")) {
        s2 = get(read(clip, "Const"), "XSCALE");
      } else {
        s2 = 0 - amount(get(read(clip, "Const"), "XSCALE"));
      }
      set(s0, "_xscale", s2);
      set(get(this, "firstBlock"), "_yscale", get(read(clip, "Const"), "YSCALE"));
      set(get(this, "firstBlock"), "_x", get(this, "baseX"));
      set(get(this, "firstBlock"), "_y", get(this, "baseY"));
      call(get(this, "firstBlock"), "stop");
      set(this, "socle", callValue(read(clip, "Utopiz_RunWithObfuscation"), "mt.DepthManager.attach", get(get(this, "game"), "dm"), "socle", get(read(clip, "Const"), "DP_BG")));
      s0 = get(this, "socle");
      if (get(this, "isLeftTower")) {
        s2 = get(read(clip, "Const"), "XSCALE");
      } else {
        s2 = 0 - amount(get(read(clip, "Const"), "XSCALE"));
      }
      set(s0, "_xscale", s2);
      set(get(this, "socle"), "_yscale", get(read(clip, "Const"), "YSCALE"));
      set(get(this, "socle"), "_x", get(this, "baseX"));
      set(get(this, "socle"), "_y", get(this, "baseY"));
      set(get(get(this, "firstBlock"), "remove"), "onRelease", function f40() {
        call(v2_that, "displayChoiceBarFromFirstBlock");
      });
      set(get(get(this, "firstBlock"), "remove"), "onReleaseOutside", function f41() {
        call(v2_that, "hideChoiceBar");
      });
    });
    set(get(read(clip, "Tower"), "prototype"), "addBlock", function f42(r2, r3, r4) {
      let v3_that, r5, r11, r6, t1, s0, r0, r7, r8, r9, r10, t2, t3;
      v3_that = this;
      set(get(get(this, "firstBlock"), "remove"), "onRelease", function f43() {
        call(v3_that, "displayChoiceBarFromFirstBlock");
      });
      set(get(get(call(get(this, "blocks"), "last"), "mc"), "remove"), "onRelease", function f44() {
        call(v3_that, "displayChoiceBarFromBlock");
      });
      r5 = call(read(clip, "Block"), "createBlock", r2, get(this, "game"), get(this, "isLeftTower"));
      if (r3) {
        set(get(r5, "mc"), "_x", get(this, "baseX"));
        set(get(r5, "mc"), "_y", get(this, "baseY"));
        r6 = create(read(clip, "ElevationAnim"), get(r5, "mc"), amount(get(this, "baseY")) - amount(get(read(clip, "Const"), "BLOCK_HEIGHT")), true);
        set(r6, "onEnd", r4);
        call(get(get(this, "game"), "anim"), "push", r6);
        t1 = namesOf(get(get(this, "blocks"), "array"));
        s0 = t1;
        while ((r0 = s0.pop()) !== null) {
          turn();
          r7 = r0;
          r8 = get(get(get(this, "blocks"), "array"), r7);
          r9 = create(read(clip, "ElevationAnim"), get(r8, "mc"), amount(get(get(r8, "mc"), "_y")) - amount(get(read(clip, "Const"), "BLOCK_HEIGHT")), false);
          call(get(get(this, "game"), "anim"), "push", r9);
        }
        call(get(this, "blocks"), "push", r5);
        set(r5, "index", 0);
        r10 = 1;
        t2 = namesOf(get(get(this, "blocks"), "array"));
        s0 = t2;
        while ((r0 = s0.pop()) !== null) {
          turn();
          r7 = r0;
          r8 = get(get(get(this, "blocks"), "array"), r7);
          t3 = r10;
          r10 = +amount(r10) + 1;
          set(r8, "index", t3);
        }
        call(this, "giveControlToBlock", call(get(this, "blocks"), "last"));
        call(this, "swapDepths");
      } else {
        r11 = call(get(this, "blocks"), "last");
        set(get(r5, "mc"), "_x", get(this, "baseX"));
        set(get(r5, "mc"), "_y", get(get(r11, "mc"), "_y"));
        r6 = create(read(clip, "ElevationAnim"), get(r5, "mc"), amount(get(get(r11, "mc"), "_y")) - amount(get(read(clip, "Const"), "BLOCK_HEIGHT")), true);
        set(r6, "onEnd", r4);
        call(get(get(this, "game"), "anim"), "push", r6);
        call(get(this, "blocks"), "add", r5);
        set(r5, "index", get(get(this, "blocks"), "length"));
        call(this, "giveControlToBlock", r5);
      }
    });
    set(get(read(clip, "Tower"), "prototype"), "updateAvailableTokens", function f45() {
      let t1, s0, r0, r2, r3;
      set(this, "expectedCost", 0);
      t1 = namesOf(get(get(this, "blocks"), "array"));
      s0 = t1;
      while ((r0 = s0.pop()) !== null) {
        turn();
        r2 = r0;
        r3 = get(get(get(this, "blocks"), "array"), r2);
        set(this, "tokens", add(get(this, "tokens"), get(r3, "cost")));
      }
      set(this, "tokens", add(get(this, "tokens"), get(read(clip, "Const"), "TURN_TOKENS")));
    });
    set(get(read(clip, "Tower"), "prototype"), "updateActionsCount", function f46() {
      let t1, s0, r0, r2, r3;
      set(this, "availableActions", 0);
      t1 = namesOf(get(get(this, "blocks"), "array"));
      s0 = t1;
      while ((r0 = s0.pop()) !== null) {
        turn();
        r2 = r0;
        r3 = get(get(get(this, "blocks"), "array"), r2);
        set(this, "availableActions", add(get(this, "availableActions"), get(r3, "actions")));
      }
      set(this, "availableActions", add(get(this, "availableActions"), get(read(clip, "Const"), "TURN_ACTIONS")));
    });
    set(get(read(clip, "Tower"), "prototype"), "getBudget", function f47() {
      return amount(get(this, "tokens")) - amount(get(this, "expectedCost"));
    });
    set(get(read(clip, "Tower"), "prototype"), "getRemainingActions", function f48() {
      return get(this, "availableActions");
    });
    set(get(read(clip, "Tower"), "prototype"), "displayChoiceBarFromFirstBlock", function f49() {
      if (get(this, "_lock")) {
        return undefined;
      } else {
        callValue(read(clip, "JSTrace"), "Tower.displayChoiceBarFromFirstBlock | _height : " + toText(get(get(this, "firstBlock"), "_height")));
        call(this, "displayChoiceBar", get(this, "baseX"), get(this, "baseY"), 0);
      }
    });
    set(get(read(clip, "Tower"), "prototype"), "displayChoiceBarFromBlock", function f50() {
      let r2;
      if (get(this, "_lock")) {
        return undefined;
      } else {
        r2 = call(get(this, "blocks"), "last");
        callValue(read(clip, "JSTrace"), "Tower.displayChoiceBarFromBlock | _height : " + toText(get(get(r2, "mc"), "_height")));
        call(this, "displayChoiceBar", get(get(r2, "mc"), "_x"), get(get(r2, "mc"), "_y"), get(r2, "index"));
      }
    });
    set(get(read(clip, "Tower"), "prototype"), "giveControlToBlock", function f51(r2) {
      let v4_that, t1, s0, r0, r3, r4;
      v4_that = this;
      t1 = namesOf(get(get(this, "blocks"), "array"));
      s0 = t1;
      while ((r0 = s0.pop()) !== null) {
        turn();
        r3 = r0;
        r4 = get(get(get(this, "blocks"), "array"), r3);
        call(this, "removeControlFromBlock", r4);
      }
      set(get(get(r2, "mc"), "remove"), "onRelease", function f52() {
        call(v4_that, "displayChoiceBarFromBlock");
      });
      set(get(get(r2, "mc"), "remove"), "onReleaseOutside", function f53() {
        call(v4_that, "hideChoiceBar");
      });
    });
    set(get(read(clip, "Tower"), "prototype"), "removeControlFromBlock", function f54(r1) {
      set(get(get(r1, "mc"), "remove"), "onRelease", function f55() {
      });
      set(get(get(r1, "mc"), "remove"), "onReleaseOutside", function f56() {
      });
    });
    set(get(read(clip, "Tower"), "prototype"), "lock", function f57() {
      set(this, "_lock", true);
    });
    set(get(read(clip, "Tower"), "prototype"), "unLock", function f58() {
      set(this, "_lock", false);
    });
    set(get(read(clip, "Tower"), "prototype"), "swapDepths", function f59() {
      let t1, s0, r0, r2, r3;
      t1 = namesOf(get(get(this, "blocks"), "array"));
      s0 = t1;
      while ((r0 = s0.pop()) !== null) {
        turn();
        r2 = r0;
        r3 = get(get(get(this, "blocks"), "array"), r2);
        callValue(read(clip, "Utopiz_RunWithObfuscation"), "mt.DepthManager.over", get(get(this, "game"), "dm"), get(r3, "mc"));
      }
      callValue(read(clip, "Utopiz_RunWithObfuscation"), "mt.DepthManager.over", get(get(this, "game"), "dm"), get(this, "firstBlock"));
      callValue(read(clip, "Utopiz_RunWithObfuscation"), "mt.DepthManager.over", get(get(this, "game"), "dm"), get(this, "socle"));
    });
    set(get(read(clip, "Tower"), "prototype"), "displayChoiceBar", function f60(r2, r3, r4) {
      let v5_that;
      if (get(this, "_lock")) {
        return undefined;
      } else {
        v5_that = this;
        call(get(this, "game"), "displayChoiceBar", r2, r3, r4);
        set(get(get(this, "firstBlock"), "remove"), "onRelease", function f61() {
          call(v5_that, "hideChoiceBar");
        });
        set(get(get(call(get(this, "blocks"), "last"), "mc"), "remove"), "onRelease", function f62() {
          call(v5_that, "hideChoiceBar");
        });
      }
    });
    set(get(read(clip, "Tower"), "prototype"), "hideChoiceBar", function f63() {
      let v6_that;
      if (get(this, "_lock")) {
        return undefined;
      } else {
        v6_that = this;
        call(get(this, "game"), "hideChoiceBar");
        set(get(get(this, "firstBlock"), "remove"), "onRelease", function f64() {
          call(v6_that, "displayChoiceBarFromFirstBlock");
        });
        set(get(get(call(get(this, "blocks"), "last"), "mc"), "remove"), "onRelease", function f65() {
          call(v6_that, "displayChoiceBarFromBlock");
        });
      }
    });
    set(get(read(clip, "Tower"), "prototype"), "getCount", function f66() {
      return get(get(this, "blocks"), "length");
    });
    write(clip, "Block", function f67(r2, r3, r4, r5, r6, r7) {
      set(this, "attack", undefined);
      set(this, "defense", undefined);
      set(this, "game", undefined);
      set(this, "index", undefined);
      set(this, "actions", undefined);
      set(this, "cost", undefined);
      set(this, "type", undefined);
      set(this, "mc", undefined);
      call(this, "_new", r2, r3, r4, r5, r6, r7);
    });
    set(get(read(clip, "Block"), "prototype"), "_new", function f68(r2, r3, r4, r5, r6, r7) {
      set(this, "game", r7);
      set(this, "cost", r2);
      set(this, "type", r6);
      set(this, "attack", r3);
      set(this, "defense", r4);
      set(this, "type", r6);
      set(this, "actions", r5);
    });
    set(get(read(clip, "Block"), "prototype"), "buildBlock", function f69(r2, r3) {
      let s0, s2;
      set(this, "mc", callValue(read(clip, "Utopiz_RunWithObfuscation"), "mt.DepthManager.attach", get(get(this, "game"), "dm"), r2, get(read(clip, "Const"), "DP_BLOCK")));
      s0 = get(this, "mc");
      if (r3) {
        s2 = 0 - amount(get(read(clip, "Const"), "XSCALE"));
      } else {
        s2 = get(read(clip, "Const"), "XSCALE");
      }
      set(s0, "_xscale", s2);
      set(get(this, "mc"), "_yscale", get(read(clip, "Const"), "YSCALE"));
      if (r3) {
        s0 = 2;
      } else {
        s0 = 1;
      }
      call(get(get(this, "mc"), "skin"), "gotoAndStop", s0);
    });
    set(get(read(clip, "Block"), "prototype"), "clean", function f70() {
      call(get(this, "mc"), "removeMovieClip");
    });
    set(read(clip, "Block"), "getCost", function f71(r1) {
      let r0;
      r0 = get(r1, 0);
      if (r0 === "BAttack") {
        return 2;
      } else if (r0 === "BDefense") {
        return 1;
      } else if (r0 === "BSupply") {
        return 2;
      } else if (r0 === "BBuilder") {
        return 1;
      }
    });
    set(read(clip, "Block"), "getActions", function f72(r1) {
      let r0;
      r0 = get(r1, 0);
      if (r0 === "BBuilder") {
        return 1;
      } else {
        return 0;
      }
    });
    set(read(clip, "Block"), "createBlock", function f73(r2, r3, r4) {
      let r0;
      r0 = get(r2, 0);
      if (r0 === "BAttack") {
        return call(this, "createAttackBlock", r3, r4);
      } else if (r0 === "BDefense") {
        return call(this, "createDefenseBlock", r3, r4);
      } else if (r0 === "BSupply") {
        return call(this, "createSupplyBlock", r3, r4);
      } else if (r0 === "BBuilder") {
        return call(this, "createBuilderBlock", r3, r4);
      } else {
        return null;
      }
    });
    set(read(clip, "Block"), "createAttackBlock", function f74(r1, r2) {
      let r3, s0, r4;
      r3 = create(read(clip, "Block"), 2, 1, 0, 0, call(read(clip, "BlockType"), "BAttack"), r1);
      if (r2) {
        s0 = false;
      } else {
        s0 = true;
      }
      r4 = s0;
      call(r3, "buildBlock", "attackBlock", r4);
      return r3;
    });
    set(read(clip, "Block"), "createDefenseBlock", function f75(r1, r2) {
      let r3, s0, r4;
      r3 = create(read(clip, "Block"), 1, 0, 1, 0, call(read(clip, "BlockType"), "BDefense"), r1);
      if (r2) {
        s0 = false;
      } else {
        s0 = true;
      }
      r4 = s0;
      call(r3, "buildBlock", "defenseBlock", r4);
      return r3;
    });
    set(read(clip, "Block"), "createSupplyBlock", function f76(r1, r2) {
      let r3, s0, r4;
      r3 = create(read(clip, "Block"), 2, 0, 0, 0, call(read(clip, "BlockType"), "BSupply"), r1);
      if (r2) {
        s0 = false;
      } else {
        s0 = true;
      }
      r4 = s0;
      call(r3, "buildBlock", "supplyBlock", r4);
      return r3;
    });
    set(read(clip, "Block"), "createBuilderBlock", function f77(r1, r2) {
      let r3, s0, r4;
      r3 = create(read(clip, "Block"), 1, 0, 0, 1, call(read(clip, "BlockType"), "BBuilder"), r1);
      if (r2) {
        s0 = false;
      } else {
        s0 = true;
      }
      r4 = s0;
      call(r3, "buildBlock", "buildBlock", r4);
      return r3;
    });
    write(clip, "ChoiceBar", function f78(r2) {
      set(this, "WIDTH", 20);
      set(this, "HEIGHT", 20);
      set(this, "displayed", undefined);
      set(this, "iconeAttack", undefined);
      set(this, "iconeDefense", undefined);
      set(this, "iconeSupply", undefined);
      set(this, "iconeBuild", undefined);
      set(this, "index", undefined);
      set(this, "game", undefined);
      call(this, "_new", r2);
    });
    set(get(read(clip, "ChoiceBar"), "prototype"), "_new", function f79(r2) {
      let v7_that;
      v7_that = this;
      set(this, "game", r2);
      set(this, "displayed", false);
      set(this, "iconeAttack", callValue(read(clip, "Utopiz_RunWithObfuscation"), "mt.DepthManager.attach", get(get(this, "game"), "dm"), "iconeAttack", get(read(clip, "Const"), "DP_CHOICEBAR")));
      set(this, "iconeDefense", callValue(read(clip, "Utopiz_RunWithObfuscation"), "mt.DepthManager.attach", get(get(this, "game"), "dm"), "iconeDefense", get(read(clip, "Const"), "DP_CHOICEBAR")));
      set(this, "iconeSupply", callValue(read(clip, "Utopiz_RunWithObfuscation"), "mt.DepthManager.attach", get(get(this, "game"), "dm"), "iconeSupply", get(read(clip, "Const"), "DP_CHOICEBAR")));
      set(this, "iconeBuild", callValue(read(clip, "Utopiz_RunWithObfuscation"), "mt.DepthManager.attach", get(get(this, "game"), "dm"), "iconeBuild", get(read(clip, "Const"), "DP_CHOICEBAR")));
      set(get(this, "iconeAttack"), "_xscale", get(read(clip, "Const"), "XSCALE"));
      set(get(this, "iconeDefense"), "_xscale", get(read(clip, "Const"), "XSCALE"));
      set(get(this, "iconeSupply"), "_xscale", get(read(clip, "Const"), "XSCALE"));
      set(get(this, "iconeBuild"), "_xscale", get(read(clip, "Const"), "XSCALE"));
      set(get(this, "iconeAttack"), "_yscale", get(read(clip, "Const"), "YSCALE"));
      set(get(this, "iconeDefense"), "_yscale", get(read(clip, "Const"), "YSCALE"));
      set(get(this, "iconeSupply"), "_yscale", get(read(clip, "Const"), "YSCALE"));
      set(get(this, "iconeBuild"), "_yscale", get(read(clip, "Const"), "YSCALE"));
      call(get(this, "iconeAttack"), "gotoAndStop", 1);
      call(get(this, "iconeDefense"), "gotoAndStop", 1);
      call(get(this, "iconeSupply"), "gotoAndStop", 1);
      call(get(this, "iconeBuild"), "gotoAndStop", 1);
      set(get(this, "iconeAttack"), "onRollOver", function f80() {
        call(v7_that, "attackLightOn");
      });
      set(get(this, "iconeAttack"), "onRollOut", function f81() {
        call(v7_that, "attackLightOff");
      });
      set(get(this, "iconeAttack"), "onReleaseOutside", function f82() {
        call(v7_that, "attackLightOff");
      });
      set(get(this, "iconeAttack"), "onRelease", function f83() {
        call(v7_that, "attack");
      });
      set(get(this, "iconeDefense"), "onRollOver", function f84() {
        call(v7_that, "defenseLightOn");
      });
      set(get(this, "iconeDefense"), "onRollOut", function f85() {
        call(v7_that, "defenseLightOff");
      });
      set(get(this, "iconeDefense"), "onReleaseOutside", function f86() {
        call(v7_that, "defenseLightOff");
      });
      set(get(this, "iconeDefense"), "onRelease", function f87() {
        call(v7_that, "defense");
      });
      set(get(this, "iconeSupply"), "onRollOver", function f88() {
        call(v7_that, "supplyLightOn");
      });
      set(get(this, "iconeSupply"), "onRollOut", function f89() {
        call(v7_that, "supplyLightOff");
      });
      set(get(this, "iconeSupply"), "onReleaseOutside", function f90() {
        call(v7_that, "supplyLightOff");
      });
      set(get(this, "iconeSupply"), "onRelease", function f91() {
        call(v7_that, "supply");
      });
      set(get(this, "iconeBuild"), "onRollOver", function f92() {
        call(v7_that, "buildLightOn");
      });
      set(get(this, "iconeBuild"), "onRollOut", function f93() {
        call(v7_that, "buildLightOff");
      });
      set(get(this, "iconeBuild"), "onReleaseOutside", function f94() {
        call(v7_that, "buildLightOff");
      });
      set(get(this, "iconeBuild"), "onRelease", function f95() {
        call(v7_that, "build");
      });
      call(this, "hide");
    });
    set(get(read(clip, "ChoiceBar"), "prototype"), "show", function f96(r2, r3, r4, r5) {
      let r6, t1, t2, t3, t4, t5, t6, t7, t8;
      callValue(read(clip, "JSTrace"), "ChoiceBar.show | Tokens : " + toText(r5));
      set(this, "displayed", true);
      set(this, "index", r4);
      r6 = get(this, "HEIGHT");
      t1 = call(read(clip, "BlockType"), "BBuilder");
      t2 = read(clip, "Block");
      if (!(amount(call(t2, "getCost", t1)) > amount(r5))) {
        set(get(this, "iconeBuild"), "_visible", true);
        set(get(this, "iconeBuild"), "_x", add(r2, get(this, "WIDTH")));
        set(get(this, "iconeBuild"), "_y", amount(r3) - amount(r6));
        r6 = add(r6, get(get(this, "iconeBuild"), "_height"));
      }
      t3 = call(read(clip, "BlockType"), "BAttack");
      t4 = read(clip, "Block");
      if (!(amount(call(t4, "getCost", t3)) > amount(r5))) {
        set(get(this, "iconeAttack"), "_visible", true);
        set(get(this, "iconeAttack"), "_x", add(r2, get(this, "WIDTH")));
        set(get(this, "iconeAttack"), "_y", amount(r3) - amount(r6));
        r6 = add(r6, get(get(this, "iconeAttack"), "_height"));
      }
      t5 = call(read(clip, "BlockType"), "BDefense");
      t6 = read(clip, "Block");
      if (!(amount(call(t6, "getCost", t5)) > amount(r5))) {
        set(get(this, "iconeDefense"), "_visible", true);
        set(get(this, "iconeDefense"), "_x", add(r2, get(this, "WIDTH")));
        set(get(this, "iconeDefense"), "_y", amount(r3) - amount(r6));
        r6 = add(r6, get(get(this, "iconeDefense"), "_height"));
      }
      t7 = call(read(clip, "BlockType"), "BSupply");
      t8 = read(clip, "Block");
      if (!(amount(call(t8, "getCost", t7)) > amount(r5))) {
        set(get(this, "iconeSupply"), "_visible", true);
        set(get(this, "iconeSupply"), "_x", add(r2, get(this, "WIDTH")));
        set(get(this, "iconeSupply"), "_y", amount(r3) - amount(r6));
        r6 = add(r6, get(get(this, "iconeSupply"), "_height"));
      }
    });
    set(get(read(clip, "ChoiceBar"), "prototype"), "hide", function f97() {
      set(this, "displayed", false);
      set(get(this, "iconeAttack"), "_visible", false);
      set(get(this, "iconeDefense"), "_visible", false);
      set(get(this, "iconeSupply"), "_visible", false);
      set(get(this, "iconeBuild"), "_visible", false);
      set(this, "index", -1);
    });
    set(get(read(clip, "ChoiceBar"), "prototype"), "clean", function f98() {
      call(get(this, "iconeAttack"), "removeMovieClip");
      call(get(this, "iconeDefense"), "removeMovieClip");
      call(get(this, "iconeSupply"), "removeMovieClip");
      call(get(this, "iconeBuild"), "removeMovieClip");
    });
    set(get(read(clip, "ChoiceBar"), "prototype"), "attackLightOn", function f99() {
      call(get(this, "iconeAttack"), "gotoAndStop", 2);
    });
    set(get(read(clip, "ChoiceBar"), "prototype"), "attackLightOff", function f100() {
      call(get(this, "iconeAttack"), "gotoAndStop", 1);
    });
    set(get(read(clip, "ChoiceBar"), "prototype"), "attack", function f101() {
      let s0, t1, t2;
      call(get(this, "iconeAttack"), "gotoAndStop", 1);
      if (get(this, "index") != 0) {
        s0 = false;
      } else {
        s0 = true;
      }
      t1 = call(read(clip, "BlockType"), "BAttack");
      t2 = get(this, "game");
      call(t2, "onBlockChoosed", t1, s0);
      call(this, "hide");
    });
    set(get(read(clip, "ChoiceBar"), "prototype"), "defenseLightOn", function f102() {
      call(get(this, "iconeDefense"), "gotoAndStop", 2);
    });
    set(get(read(clip, "ChoiceBar"), "prototype"), "defenseLightOff", function f103() {
      call(get(this, "iconeDefense"), "gotoAndStop", 1);
    });
    set(get(read(clip, "ChoiceBar"), "prototype"), "defense", function f104() {
      let s0, t1, t2;
      call(get(this, "iconeDefense"), "gotoAndStop", 1);
      if (get(this, "index") != 0) {
        s0 = false;
      } else {
        s0 = true;
      }
      t1 = call(read(clip, "BlockType"), "BDefense");
      t2 = get(this, "game");
      call(t2, "onBlockChoosed", t1, s0);
      call(this, "hide");
    });
    set(get(read(clip, "ChoiceBar"), "prototype"), "supplyLightOn", function f105() {
      call(get(this, "iconeSupply"), "gotoAndStop", 2);
    });
    set(get(read(clip, "ChoiceBar"), "prototype"), "supplyLightOff", function f106() {
      call(get(this, "iconeSupply"), "gotoAndStop", 1);
    });
    set(get(read(clip, "ChoiceBar"), "prototype"), "supply", function f107() {
      let s0, t1, t2;
      call(get(this, "iconeSupply"), "gotoAndStop", 1);
      if (get(this, "index") != 0) {
        s0 = false;
      } else {
        s0 = true;
      }
      t1 = call(read(clip, "BlockType"), "BSupply");
      t2 = get(this, "game");
      call(t2, "onBlockChoosed", t1, s0);
      call(this, "hide");
    });
    set(get(read(clip, "ChoiceBar"), "prototype"), "buildLightOn", function f108() {
      call(get(this, "iconeBuild"), "gotoAndStop", 2);
    });
    set(get(read(clip, "ChoiceBar"), "prototype"), "buildLightOff", function f109() {
      call(get(this, "iconeBuild"), "gotoAndStop", 1);
    });
    set(get(read(clip, "ChoiceBar"), "prototype"), "build", function f110() {
      let s0, t1, t2;
      call(get(this, "iconeBuild"), "gotoAndStop", 1);
      if (get(this, "index") != 0) {
        s0 = false;
      } else {
        s0 = true;
      }
      t1 = call(read(clip, "BlockType"), "BBuilder");
      t2 = get(this, "game");
      call(t2, "onBlockChoosed", t1, s0);
      call(this, "hide");
    });
    write(clip, "ElevationAnim", function f111(r2, r3, r4) {
      set(this, "mc", undefined);
      set(this, "onEnd", undefined);
      set(this, "onUpdate", undefined);
      set(this, "destinationY", undefined);
      set(this, "jump", undefined);
      set(this, "alphaJump", undefined);
      set(this, "steps", undefined);
      set(this, "useAlpha", undefined);
      call(this, "_new", r2, r3, r4);
    });
    set(get(read(clip, "ElevationAnim"), "prototype"), "_new", function f112(r2, r3, r4) {
      set(this, "steps", 10);
      set(this, "destinationY", r3);
      set(this, "mc", r2);
      set(this, "jump", (amount(get(get(this, "mc"), "_y")) - amount(get(this, "destinationY"))) / amount(get(this, "steps")));
      set(this, "useAlpha", r4);
      if (get(this, "useAlpha")) {
        set(this, "alphaJump", 100 / amount(get(this, "steps")));
        set(get(this, "mc"), "_alpha", 0);
      }
    });
    set(get(read(clip, "ElevationAnim"), "prototype"), "play", function f113() {
      let r2, t1, s0;
      r2 = callValue(read(clip, "Utopiz_RunWithObfuscation"), "mt.Timer.tmod");
      set(get(this, "mc"), "_y", amount(get(get(this, "mc"), "_y")) - amount(get(this, "jump")) * amount(r2));
      if (get(this, "useAlpha")) {
        set(get(this, "mc"), "_alpha", add(get(get(this, "mc"), "_alpha"), get(this, "alphaJump")));
      }
      t1 = get(this, "steps");
      set(this, "steps", +amount(get(this, "steps")) - 1);
      s0 = !(amount(t1) > 0);
      if (amount(t1) > 0) {
        s0 = !(amount(get(get(this, "mc"), "_y")) > amount(get(this, "destinationY")));
      }
      if (s0) {
        set(get(this, "mc"), "_alpha", 100);
        set(get(this, "mc"), "_y", get(this, "destinationY"));
        return true;
      } else {
        return false;
      }
    });
    write(clip, "SteppedAnim", function f114(r2, r3) {
      set(this, "mc", undefined);
      set(this, "onEnd", undefined);
      set(this, "onUpdate", undefined);
      set(this, "cur", undefined);
      call(this, "_new", r2, r3);
    });
    set(get(read(clip, "SteppedAnim"), "prototype"), "_new", function f115(r2, r3) {
      set(this, "mc", r2);
      set(get(this, "mc"), "_visible", true);
      call(get(this, "mc"), "gotoAndStop", r3);
      set(this, "cur", 0);
    });
    set(get(read(clip, "SteppedAnim"), "prototype"), "play", function f116() {
      let r2, t1, t2;
      r2 = callValue(read(clip, "Utopiz_RunWithObfuscation"), "mt.Timer.tmod");
      set(this, "cur", add(get(this, "cur"), r2));
      t1 = call(read(clip, "Math"), "floor", get(this, "cur"));
      t2 = get(get(this, "mc"), "smc");
      call(t2, "gotoAndStop", t1);
      call(this, "onUpdate", get(this, "mc"), get(this, "cur"));
      if (amount(get(this, "cur")) < amount(get(get(get(this, "mc"), "smc"), "_totalframes")) - 1) {
        return false;
      } else {
        set(get(this, "mc"), "_visible", false);
        return true;
      }
    });
  },
];
