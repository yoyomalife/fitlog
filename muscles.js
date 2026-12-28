// 운동 → 근육 (primary 주동근, secondary 보조근). 근육 id는 muscle_model.js 의 meta id와 같음. 일반 운동학 기준 초안, 사용자 검수 대기.
// 여기 없는 운동은 근육 정보 없음으로 표시. 수정 후 새로고침.
window.WF_MUSCLES = {
 "labels": {"quad": "대퇴사두", "hamstring": "햄스트링", "gmax": "대둔근", "gmed": "중둔근·소둔근", "adductor": "내전근", "calf": "종아리", "tibialis": "전경골근", "hipflex": "장요근", "trap": "승모근", "rhomboid": "능형근", "rotator": "회전근개·대원근", "erector": "척추기립근", "pec": "대흉근", "serratus": "전거근", "delt_f": "전면 삼각근", "delt_s": "측면 삼각근", "delt_r": "후면 삼각근", "biceps": "이두근", "triceps": "삼두근", "forearm": "전완", "oblique": "복사근", "abs": "복직근", "lat": "광배근"},
 "muscles": {
  "레그프레스": {
   "primary": [
    "quad"
   ],
   "secondary": [
    "gmax",
    "adductor",
    "hamstring",
    "calf"
   ]
  },
  "레그프레스-뒷벅지": {
   "primary": [
    "hamstring",
    "gmax"
   ],
   "secondary": [
    "quad",
    "adductor"
   ]
  },
  "레그 익스텐션": {
   "primary": [
    "quad"
   ],
   "secondary": []
  },
  "스쿼트": {
   "primary": [
    "quad",
    "gmax"
   ],
   "secondary": [
    "adductor",
    "hamstring",
    "erector",
    "abs",
    "calf"
   ]
  },
  "스쿼트-바벨": {
   "primary": [
    "quad",
    "gmax"
   ],
   "secondary": [
    "adductor",
    "hamstring",
    "erector",
    "abs",
    "calf"
   ]
  },
  "스쿼트-스미스": {
   "primary": [
    "quad",
    "gmax"
   ],
   "secondary": [
    "adductor",
    "hamstring",
    "erector",
    "abs",
    "calf"
   ]
  },
  "스쿼트-덤벨": {
   "primary": [
    "quad",
    "gmax"
   ],
   "secondary": [
    "adductor",
    "hamstring",
    "erector",
    "abs",
    "calf"
   ]
  },
  "스쿼트-원판": {
   "primary": [
    "quad",
    "gmax"
   ],
   "secondary": [
    "adductor",
    "hamstring",
    "erector",
    "abs",
    "calf"
   ]
  },
  "스쿼트-짧은바벨": {
   "primary": [
    "quad",
    "gmax"
   ],
   "secondary": [
    "adductor",
    "hamstring",
    "erector",
    "abs",
    "calf"
   ]
  },
  "스쿼트-케틀벨": {
   "primary": [
    "quad",
    "gmax"
   ],
   "secondary": [
    "adductor",
    "hamstring",
    "erector",
    "abs",
    "calf"
   ]
  },
  "스쿼트-맨몸": {
   "primary": [
    "quad",
    "gmax"
   ],
   "secondary": [
    "adductor",
    "hamstring",
    "calf"
   ]
  },
  "와이드 스쿼트-덤벨": {
   "primary": [
    "gmax",
    "adductor",
    "quad"
   ],
   "secondary": [
    "hamstring",
    "gmed"
   ]
  },
  "스쿼트-스플릿": {
   "primary": [
    "quad",
    "gmax"
   ],
   "secondary": [
    "gmed",
    "adductor",
    "hamstring"
   ]
  },
  "런지": {
   "primary": [
    "quad",
    "gmax"
   ],
   "secondary": [
    "hamstring",
    "gmed",
    "adductor",
    "calf"
   ]
  },
  "런지-바벨": {
   "primary": [
    "quad",
    "gmax"
   ],
   "secondary": [
    "hamstring",
    "gmed",
    "adductor",
    "calf"
   ]
  },
  "런지-덤벨": {
   "primary": [
    "quad",
    "gmax"
   ],
   "secondary": [
    "hamstring",
    "gmed",
    "adductor",
    "calf"
   ]
  },
  "데드리프트-스티프": {"primary": ["hamstring", "gmax"], "secondary": ["erector", "lat", "trap", "forearm", "adductor"]},
  "데드리프트-덤벨-스티프": {"primary": ["hamstring", "gmax"], "secondary": ["erector", "lat", "trap", "forearm", "adductor"]},
  "데드리프트": {
   "primary": [
    "gmax",
    "hamstring",
    "erector"
   ],
   "secondary": [
    "trap",
    "lat",
    "forearm",
    "quad",
    "adductor"
   ]
  },
  "데드리프트-덤벨": {
   "primary": [
    "gmax",
    "hamstring",
    "erector"
   ],
   "secondary": [
    "trap",
    "lat",
    "forearm",
    "quad",
    "adductor"
   ]
  },
  "레그컬": {
   "primary": [
    "hamstring"
   ],
   "secondary": [
    "calf"
   ]
  },
  "힙 어브덕션": {
   "primary": [
    "gmed",
    "gmax"
   ],
   "secondary": []
  },
  "힙 어덕션": {
   "primary": [
    "adductor"
   ],
   "secondary": []
  },
  "케이블 킥백": {
   "primary": [
    "gmax"
   ],
   "secondary": [
    "hamstring"
   ]
  },
  "백 익스텐션": {
   "primary": [
    "erector",
    "gmax"
   ],
   "secondary": [
    "hamstring"
   ]
  },
  "케틀벨": {
   "primary": [
    "gmax",
    "hamstring"
   ],
   "secondary": [
    "erector",
    "delt_f",
    "forearm",
    "quad"
   ]
  },
  "랫풀다운": {
   "primary": [
    "lat"
   ],
   "secondary": [
    "biceps",
    "rhomboid",
    "rotator",
    "forearm"
   ]
  },
  "풀업": {
   "primary": [
    "lat"
   ],
   "secondary": [
    "biceps",
    "rhomboid",
    "rotator",
    "forearm"
   ]
  },
  "암풀다운": {
   "primary": [
    "lat"
   ],
   "secondary": [
    "triceps",
    "rotator"
   ]
  },
  "케이블 롱풀": {
   "primary": [
    "lat",
    "rhomboid"
   ],
   "secondary": [
    "trap",
    "biceps",
    "delt_r",
    "erector"
   ]
  },
  "티바 로우": {
   "primary": [
    "lat",
    "rhomboid",
    "trap"
   ],
   "secondary": [
    "biceps",
    "delt_r",
    "erector",
    "forearm"
   ]
  },
  "덤벨 로우": {
   "primary": [
    "lat",
    "rhomboid"
   ],
   "secondary": [
    "biceps",
    "delt_r",
    "trap",
    "forearm"
   ]
  },
  "체스트 프레스": {
   "primary": [
    "pec"
   ],
   "secondary": [
    "delt_f",
    "triceps"
   ]
  },
  "체스트 프레스-스미스": {
   "primary": [
    "pec"
   ],
   "secondary": [
    "delt_f",
    "triceps"
   ]
  },
  "체스트 프레스-덤벨-플랫": {"primary": ["pec"], "secondary": ["delt_f", "triceps"]},
  "체스트 프레스-덤벨-인클라인": {"primary": ["pec", "delt_f"], "secondary": ["triceps"]},
  "체스트 프레스-덤벨-디클라인": {"primary": ["pec"], "secondary": ["delt_f", "triceps"]},
  "체스트 프레스-덤벨": {
   "primary": [
    "pec"
   ],
   "secondary": [
    "delt_f",
    "triceps"
   ]
  },
  "벤치프레스": {
   "primary": [
    "pec"
   ],
   "secondary": [
    "delt_f",
    "triceps"
   ]
  },
  "벤치프레스-스미스-인클라인": {"primary": ["pec", "delt_f"], "secondary": ["triceps"]},
  "벤치프레스-스미스": {
   "primary": [
    "pec"
   ],
   "secondary": [
    "delt_f",
    "triceps"
   ]
  },
  "덤벨 프레스": {
   "primary": [
    "pec"
   ],
   "secondary": [
    "delt_f",
    "triceps"
   ]
  },
  "벤치프레스-인클라인": {
   "primary": [
    "pec",
    "delt_f"
   ],
   "secondary": [
    "triceps"
   ]
  },
  "케이블 플라이": {
   "primary": [
    "pec"
   ],
   "secondary": [
    "delt_f"
   ]
  },
  "펙덱 플라이": {
   "primary": [
    "pec"
   ],
   "secondary": [
    "delt_f"
   ]
  },
  "푸쉬업": {
   "primary": [
    "pec",
    "triceps"
   ],
   "secondary": [
    "delt_f",
    "serratus",
    "abs"
   ]
  },
  "숄더프레스": {
   "primary": [
    "delt_f",
    "delt_s"
   ],
   "secondary": [
    "triceps",
    "trap",
    "serratus",
    "pec"
   ]
  },
  "숄더프레스-덤벨": {
   "primary": [
    "delt_f",
    "delt_s"
   ],
   "secondary": [
    "triceps",
    "trap",
    "serratus",
    "pec"
   ]
  },
  "숄더프레스-머신": {
   "primary": [
    "delt_f",
    "delt_s"
   ],
   "secondary": [
    "triceps",
    "trap",
    "serratus",
    "pec"
   ]
  },
  "숄더프레스-스미스": {
   "primary": [
    "delt_f",
    "delt_s"
   ],
   "secondary": [
    "triceps",
    "trap",
    "serratus",
    "pec"
   ]
  },
  "밀리터리 프레스": {
   "primary": [
    "delt_f",
    "delt_s"
   ],
   "secondary": [
    "triceps",
    "trap",
    "serratus",
    "pec"
   ]
  },
  "클린앤프레스": {
   "primary": [
    "gmax",
    "hamstring",
    "trap",
    "delt_f"
   ],
   "secondary": [
    "quad",
    "erector",
    "delt_s",
    "triceps",
    "forearm"
   ]
  },
  "OHP": {
   "primary": [
    "delt_f",
    "delt_s"
   ],
   "secondary": [
    "triceps",
    "trap",
    "serratus",
    "pec"
   ]
  },
  "사이드 레터럴 레이즈": {
   "primary": [
    "delt_s"
   ],
   "secondary": [
    "trap",
    "delt_f"
   ]
  },
  "사이드 레터럴 레이즈-시티드": {
   "primary": [
    "delt_s"
   ],
   "secondary": [
    "trap",
    "delt_f"
   ]
  },
  "프론트 레이즈": {
   "primary": [
    "delt_f"
   ],
   "secondary": [
    "delt_s",
    "pec",
    "serratus"
   ]
  },
  "프론트 레이즈-케이블": {
   "primary": [
    "delt_f"
   ],
   "secondary": [
    "delt_s",
    "pec",
    "serratus"
   ]
  },
  "프론트 레이즈-원판": {
   "primary": [
    "delt_f"
   ],
   "secondary": [
    "delt_s",
    "pec",
    "serratus"
   ]
  },
  "리어 델트 플라이": {
   "primary": [
    "delt_r"
   ],
   "secondary": [
    "rhomboid",
    "trap",
    "rotator"
   ]
  },
  "페이스 풀": {
   "primary": [
    "delt_r",
    "rotator"
   ],
   "secondary": [
    "trap",
    "rhomboid"
   ]
  },
  "컬-덤벨": {
   "primary": [
    "biceps"
   ],
   "secondary": [
    "forearm"
   ]
  },
  "컬-바벨": {
   "primary": [
    "biceps"
   ],
   "secondary": [
    "forearm"
   ]
  },
  "삼두 푸쉬다운-일자바": {"primary": ["triceps"], "secondary": ["forearm"]},
  "삼두 푸쉬다운-밧줄": {"primary": ["triceps"], "secondary": ["forearm"]},
  "삼두 푸쉬다운": {
   "primary": [
    "triceps"
   ],
   "secondary": [
    "forearm"
   ]
  },
  "삼두 맨몸(벤치)": {
   "primary": [
    "triceps"
   ],
   "secondary": [
    "delt_f",
    "pec"
   ]
  },
  "플랭크": {
   "primary": [
    "abs",
    "oblique"
   ],
   "secondary": [
    "erector",
    "delt_f",
    "gmax",
    "serratus"
   ]
  },
  "레그레이즈": {
   "primary": [
    "abs",
    "hipflex"
   ],
   "secondary": [
    "oblique"
   ]
  },
  "윗몸일으키기": {
   "primary": [
    "abs"
   ],
   "secondary": [
    "hipflex",
    "oblique"
   ]
  },
  "버피": {
   "primary": [
    "quad",
    "gmax",
    "pec"
   ],
   "secondary": [
    "triceps",
    "delt_f",
    "abs",
    "hamstring"
   ]
  },
  "달리기": {
   "primary": [
    "quad",
    "hamstring",
    "calf",
    "gmax"
   ],
   "secondary": [
    "hipflex",
    "tibialis",
    "abs"
   ]
  },
  "스텝박스": {
   "primary": [
    "quad",
    "gmax"
   ],
   "secondary": [
    "calf",
    "hamstring",
    "gmed"
   ]
  },
  "스텝박스 텝": {
   "primary": [
    "quad",
    "gmax"
   ],
   "secondary": [
    "calf",
    "hamstring",
    "gmed"
   ]
  },
  "덤벨 쓰러스터": {
   "primary": [
    "quad",
    "gmax",
    "delt_f",
    "delt_s"
   ],
   "secondary": [
    "triceps",
    "trap",
    "abs"
   ]
  }
 }
};
