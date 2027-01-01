window.BUSMATHS_12_EN = [
 {
  "num": 1,
  "en": "Applications of Matrices and Determinants",
  "ta": "Applications of Matrices and Determinants",
  "bookBack": [
   {
    "id": "bm1-1",
    "q": {
     "en": "If A = (1 2 3), the rank of AAᵀ is",
     "ta": "If A = (1 2 3), the rank of AAᵀ is"
    },
    "options": [
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "0 is the rank of a zero matrix only.",
       "ta": "0 is the rank of a zero matrix only."
      }
     },
     {
      "text": {
       "en": "2",
       "ta": "2"
      },
      "whyWrong": {
       "en": "2 needs two independent rows; AAᵀ has one row.",
       "ta": "2 needs two independent rows; AAᵀ has one row."
      }
     },
     {
      "text": {
       "en": "3",
       "ta": "3"
      },
      "whyWrong": {
       "en": "3 needs a 3×3 non-singular matrix.",
       "ta": "3 needs a 3×3 non-singular matrix."
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "1",
     "ta": "1"
    },
    "explanation": {
     "en": "AAᵀ = (14), a non-zero 1×1 matrix, so rank 1.",
     "ta": "AAᵀ = (14), a non-zero 1×1 matrix, so rank 1."
    },
    "fixed": true
   },
   {
    "id": "bm1-2",
    "q": {
     "en": "Rank of an m×n matrix with all elements 1 is",
     "ta": "Rank of an m×n matrix with all elements 1 is"
    },
    "options": [
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "0 is the rank of a zero matrix.",
       "ta": "0 is the rank of a zero matrix."
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "m",
       "ta": "m"
      },
      "whyWrong": {
       "en": "m is the number of rows; it is only the upper limit when m ≤ n.",
       "ta": "m is the number of rows; it is only the upper limit when m ≤ n."
      }
     },
     {
      "text": {
       "en": "n",
       "ta": "n"
      },
      "whyWrong": {
       "en": "n is the number of columns, not the rank here.",
       "ta": "n is the number of columns, not the rank here."
      }
     }
    ],
    "correctText": {
     "en": "1",
     "ta": "1"
    },
    "explanation": {
     "en": "All rows are identical, so only one is independent.",
     "ta": "All rows are identical, so only one is independent."
    },
    "fixed": true
   },
   {
    "id": "bm1-3",
    "q": {
     "en": "If T = [0.4 0.6; 0.2 0.8] (states A, B), then at equilibrium A is",
     "ta": "If T = [0.4 0.6; 0.2 0.8] (states A, B), then at equilibrium A is"
    },
    "options": [
     {
      "text": {
       "en": "1/4",
       "ta": "1/4"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "1/5",
       "ta": "1/5"
      },
      "whyWrong": {
       "en": "1/5 does not satisfy A = 0.4A + 0.2(1−A).",
       "ta": "1/5 does not satisfy A = 0.4A + 0.2(1−A)."
      }
     },
     {
      "text": {
       "en": "1/6",
       "ta": "1/6"
      },
      "whyWrong": {
       "en": "1/6 does not satisfy the equilibrium equation.",
       "ta": "1/6 does not satisfy the equilibrium equation."
      }
     },
     {
      "text": {
       "en": "1/8",
       "ta": "1/8"
      },
      "whyWrong": {
       "en": "1/8 does not satisfy the equilibrium equation.",
       "ta": "1/8 does not satisfy the equilibrium equation."
      }
     }
    ],
    "correctText": {
     "en": "1/4",
     "ta": "1/4"
    },
    "explanation": {
     "en": "A = 0.4A + 0.2B and A + B = 1 give A = 1/4.",
     "ta": "A = 0.4A + 0.2B and A + B = 1 give A = 1/4."
    },
    "fixed": true
   },
   {
    "id": "bm1-4",
    "q": {
     "en": "If A = [2 0; 0 8], then ρ(A) is",
     "ta": "If A = [2 0; 0 8], then ρ(A) is"
    },
    "options": [
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "0 is the rank of a zero matrix.",
       "ta": "0 is the rank of a zero matrix."
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "1 would need |A| = 0.",
       "ta": "1 would need |A| = 0."
      }
     },
     {
      "text": {
       "en": "2",
       "ta": "2"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "n",
       "ta": "n"
      },
      "whyWrong": {
       "en": "n is the rank of an n×n non-singular matrix; here n = 2.",
       "ta": "n is the rank of an n×n non-singular matrix; here n = 2."
      }
     }
    ],
    "correctText": {
     "en": "2",
     "ta": "2"
    },
    "explanation": {
     "en": "|A| = 16 ≠ 0, so ρ(A) = 2.",
     "ta": "|A| = 16 ≠ 0, so ρ(A) = 2."
    },
    "fixed": true
   },
   {
    "id": "bm1-5",
    "q": {
     "en": "Rank of [1 1 1; 1 2 3; 1 4 9] is",
     "ta": "Rank of [1 1 1; 1 2 3; 1 4 9] is"
    },
    "options": [
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "0 is the rank of a zero matrix.",
       "ta": "0 is the rank of a zero matrix."
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "1 means all rows are proportional.",
       "ta": "1 means all rows are proportional."
      }
     },
     {
      "text": {
       "en": "2",
       "ta": "2"
      },
      "whyWrong": {
       "en": "2 would need determinant = 0.",
       "ta": "2 would need determinant = 0."
      }
     },
     {
      "text": {
       "en": "3",
       "ta": "3"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "3",
     "ta": "3"
    },
    "explanation": {
     "en": "The determinant is 2 ≠ 0, so rank 3.",
     "ta": "The determinant is 2 ≠ 0, so rank 3."
    },
    "fixed": true
   },
   {
    "id": "bm1-6",
    "q": {
     "en": "Rank of the unit matrix of order n is",
     "ta": "Rank of the unit matrix of order n is"
    },
    "options": [
     {
      "text": {
       "en": "n−1",
       "ta": "n−1"
      },
      "whyWrong": {
       "en": "n−1 is the rank when exactly one row becomes zero.",
       "ta": "n−1 is the rank when exactly one row becomes zero."
      }
     },
     {
      "text": {
       "en": "n",
       "ta": "n"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "n+1",
       "ta": "n+1"
      },
      "whyWrong": {
       "en": "n+1 exceeds the order, which is impossible.",
       "ta": "n+1 exceeds the order, which is impossible."
      }
     },
     {
      "text": {
       "en": "n²",
       "ta": "n²"
      },
      "whyWrong": {
       "en": "n² is the number of elements, not the rank.",
       "ta": "n² is the number of elements, not the rank."
      }
     }
    ],
    "correctText": {
     "en": "n",
     "ta": "n"
    },
    "explanation": {
     "en": "|I| = 1 ≠ 0, so rank n.",
     "ta": "|I| = 1 ≠ 0, so rank n."
    },
    "fixed": true
   },
   {
    "id": "bm1-7",
    "q": {
     "en": "If ρ(A) = r, which is correct?",
     "ta": "If ρ(A) = r, which is correct?"
    },
    "options": [
     {
      "text": {
       "en": "All minors of order r do not vanish",
       "ta": "All minors of order r do not vanish"
      },
      "whyWrong": {
       "en": "Rank r does not require every r-order minor to be non-zero.",
       "ta": "Rank r does not require every r-order minor to be non-zero."
      }
     },
     {
      "text": {
       "en": "At least one minor of order r does not vanish",
       "ta": "At least one minor of order r does not vanish"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "At least one minor of order r+1 vanishes",
       "ta": "At least one minor of order r+1 vanishes"
      },
      "whyWrong": {
       "en": "All (r+1)-order minors must vanish, not just one.",
       "ta": "All (r+1)-order minors must vanish, not just one."
      }
     },
     {
      "text": {
       "en": "All minors of order r+1 and higher do not vanish",
       "ta": "All minors of order r+1 and higher do not vanish"
      },
      "whyWrong": {
       "en": "Higher-order minors must all be zero.",
       "ta": "Higher-order minors must all be zero."
      }
     }
    ],
    "correctText": {
     "en": "At least one minor of order r does not vanish",
     "ta": "At least one minor of order r does not vanish"
    },
    "explanation": {
     "en": "Definition of rank: some r-order minor is non-zero and all higher minors are zero.",
     "ta": "Definition of rank: some r-order minor is non-zero and all higher minors are zero."
    },
    "fixed": true
   },
   {
    "id": "bm1-8",
    "q": {
     "en": "If A is the column (1, 2, 3), the rank of AAᵀ is",
     "ta": "If A is the column (1, 2, 3), the rank of AAᵀ is"
    },
    "options": [
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "0 is the rank of a zero matrix.",
       "ta": "0 is the rank of a zero matrix."
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "2",
       "ta": "2"
      },
      "whyWrong": {
       "en": "2 would need two independent rows.",
       "ta": "2 would need two independent rows."
      }
     },
     {
      "text": {
       "en": "3",
       "ta": "3"
      },
      "whyWrong": {
       "en": "3 is the order of AAᵀ, but |AAᵀ| = 0.",
       "ta": "3 is the order of AAᵀ, but |AAᵀ| = 0."
      }
     }
    ],
    "correctText": {
     "en": "1",
     "ta": "1"
    },
    "explanation": {
     "en": "Every row of AAᵀ is a multiple of (1 2 3).",
     "ta": "Every row of AAᵀ is a multiple of (1 2 3)."
    },
    "fixed": true
   },
   {
    "id": "bm1-9",
    "q": {
     "en": "If the rank of [λ −1 0; 0 λ −1; −1 0 λ] is 2, then λ is",
     "ta": "If the rank of [λ −1 0; 0 λ −1; −1 0 λ] is 2, then λ is"
    },
    "options": [
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "2",
       "ta": "2"
      },
      "whyWrong": {
       "en": "At λ = 2 the determinant is 7, so rank is 3.",
       "ta": "At λ = 2 the determinant is 7, so rank is 3."
      }
     },
     {
      "text": {
       "en": "3",
       "ta": "3"
      },
      "whyWrong": {
       "en": "At λ = 3 the determinant is 26, so rank is 3.",
       "ta": "At λ = 3 the determinant is 26, so rank is 3."
      }
     },
     {
      "text": {
       "en": "Only real number",
       "ta": "Only real number"
      },
      "whyWrong": {
       "en": "Only real λ is too broad: λ must be exactly 1.",
       "ta": "Only real λ is too broad: λ must be exactly 1."
      }
     }
    ],
    "correctText": {
     "en": "1",
     "ta": "1"
    },
    "explanation": {
     "en": "Determinant λ³ − 1 = 0 gives λ = 1.",
     "ta": "Determinant λ³ − 1 = 0 gives λ = 1."
    },
    "fixed": true
   },
   {
    "id": "bm1-10",
    "q": {
     "en": "Rank of the diagonal matrix diag(1, 2, −3, 0, 0, 0) is",
     "ta": "Rank of the diagonal matrix diag(1, 2, −3, 0, 0, 0) is"
    },
    "options": [
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "0 is the rank of a zero matrix.",
       "ta": "0 is the rank of a zero matrix."
      }
     },
     {
      "text": {
       "en": "2",
       "ta": "2"
      },
      "whyWrong": {
       "en": "2 counts only the positive entries; −3 is also non-zero.",
       "ta": "2 counts only the positive entries; −3 is also non-zero."
      }
     },
     {
      "text": {
       "en": "3",
       "ta": "3"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "5",
       "ta": "5"
      },
      "whyWrong": {
       "en": "5 is not the count of non-zero diagonal entries.",
       "ta": "5 is not the count of non-zero diagonal entries."
      }
     }
    ],
    "correctText": {
     "en": "3",
     "ta": "3"
    },
    "explanation": {
     "en": "There are 3 non-zero diagonal elements.",
     "ta": "There are 3 non-zero diagonal elements."
    },
    "fixed": true
   },
   {
    "id": "bm1-11",
    "q": {
     "en": "If T = [0.7 0.3; 0.6 x] is a transition probability matrix, x is",
     "ta": "If T = [0.7 0.3; 0.6 x] is a transition probability matrix, x is"
    },
    "options": [
     {
      "text": {
       "en": "0.2",
       "ta": "0.2"
      },
      "whyWrong": {
       "en": "0.2 makes row 2 add to 0.8.",
       "ta": "0.2 makes row 2 add to 0.8."
      }
     },
     {
      "text": {
       "en": "0.3",
       "ta": "0.3"
      },
      "whyWrong": {
       "en": "0.3 is the (A→B) entry of row 1.",
       "ta": "0.3 is the (A→B) entry of row 1."
      }
     },
     {
      "text": {
       "en": "0.4",
       "ta": "0.4"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "0.7",
       "ta": "0.7"
      },
      "whyWrong": {
       "en": "0.7 is the (A→A) entry; row 2 would add to 1.3.",
       "ta": "0.7 is the (A→A) entry; row 2 would add to 1.3."
      }
     }
    ],
    "correctText": {
     "en": "0.4",
     "ta": "0.4"
    },
    "explanation": {
     "en": "Each row adds to 1: x = 1 − 0.6 = 0.4.",
     "ta": "Each row adds to 1: x = 1 − 0.6 = 0.4."
    },
    "fixed": true
   },
   {
    "id": "bm1-12",
    "q": {
     "en": "Which is NOT an elementary transformation?",
     "ta": "Which is NOT an elementary transformation?"
    },
    "options": [
     {
      "text": {
       "en": "Rᵢ ↔ Rⱼ",
       "ta": "Rᵢ ↔ Rⱼ"
      },
      "whyWrong": {
       "en": "Rᵢ ↔ Rⱼ is interchange of rows, a valid operation.",
       "ta": "Rᵢ ↔ Rⱼ is interchange of rows, a valid operation."
      }
     },
     {
      "text": {
       "en": "Rᵢ → 2Rᵢ + 2Cⱼ",
       "ta": "Rᵢ → 2Rᵢ + 2Cⱼ"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Rᵢ → 2Rᵢ − 4Rⱼ",
       "ta": "Rᵢ → 2Rᵢ − 4Rⱼ"
      },
      "whyWrong": {
       "en": "Rᵢ → 2Rᵢ − 4Rⱼ is a valid row operation.",
       "ta": "Rᵢ → 2Rᵢ − 4Rⱼ is a valid row operation."
      }
     },
     {
      "text": {
       "en": "Cᵢ → Cᵢ + 5Cⱼ",
       "ta": "Cᵢ → Cᵢ + 5Cⱼ"
      },
      "whyWrong": {
       "en": "Cᵢ → Cᵢ + 5Cⱼ is a valid column operation.",
       "ta": "Cᵢ → Cᵢ + 5Cⱼ is a valid column operation."
      }
     }
    ],
    "correctText": {
     "en": "Rᵢ → 2Rᵢ + 2Cⱼ",
     "ta": "Rᵢ → 2Rᵢ + 2Cⱼ"
    },
    "explanation": {
     "en": "Rows and columns cannot be mixed in one operation.",
     "ta": "Rows and columns cannot be mixed in one operation."
    },
    "fixed": true
   },
   {
    "id": "bm1-13",
    "q": {
     "en": "If ρ(A) = ρ(A,B), the system is",
     "ta": "If ρ(A) = ρ(A,B), the system is"
    },
    "options": [
     {
      "text": {
       "en": "Consistent with infinitely many solutions",
       "ta": "Consistent with infinitely many solutions"
      },
      "whyWrong": {
       "en": "Infinitely many needs equal ranks less than the number of unknowns.",
       "ta": "Infinitely many needs equal ranks less than the number of unknowns."
      }
     },
     {
      "text": {
       "en": "Consistent with a unique solution",
       "ta": "Consistent with a unique solution"
      },
      "whyWrong": {
       "en": "A unique solution needs rank = number of unknowns.",
       "ta": "A unique solution needs rank = number of unknowns."
      }
     },
     {
      "text": {
       "en": "Inconsistent",
       "ta": "Inconsistent"
      },
      "whyWrong": {
       "en": "Inconsistent means ρ(A) ≠ ρ(A,B).",
       "ta": "Inconsistent means ρ(A) ≠ ρ(A,B)."
      }
     },
     {
      "text": {
       "en": "Consistent",
       "ta": "Consistent"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "Consistent",
     "ta": "Consistent"
    },
    "explanation": {
     "en": "Equal ranks mean the system is consistent.",
     "ta": "Equal ranks mean the system is consistent."
    },
    "fixed": true
   },
   {
    "id": "bm1-14",
    "q": {
     "en": "If ρ(A) = ρ(A,B) = number of unknowns, the system is",
     "ta": "If ρ(A) = ρ(A,B) = number of unknowns, the system is"
    },
    "options": [
     {
      "text": {
       "en": "Consistent with infinitely many solutions",
       "ta": "Consistent with infinitely many solutions"
      },
      "whyWrong": {
       "en": "Infinitely many happens when rank < number of unknowns.",
       "ta": "Infinitely many happens when rank < number of unknowns."
      }
     },
     {
      "text": {
       "en": "Consistent with a unique solution",
       "ta": "Consistent with a unique solution"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Inconsistent",
       "ta": "Inconsistent"
      },
      "whyWrong": {
       "en": "Inconsistent happens when ρ(A) ≠ ρ(A,B).",
       "ta": "Inconsistent happens when ρ(A) ≠ ρ(A,B)."
      }
     },
     {
      "text": {
       "en": "Consistent",
       "ta": "Consistent"
      },
      "whyWrong": {
       "en": "“Consistent” is true but incomplete; the solution is unique.",
       "ta": "“Consistent” is true but incomplete; the solution is unique."
      }
     }
    ],
    "correctText": {
     "en": "Consistent with a unique solution",
     "ta": "Consistent with a unique solution"
    },
    "explanation": {
     "en": "Rank equal to unknowns gives a unique solution.",
     "ta": "Rank equal to unknowns gives a unique solution."
    },
    "fixed": true
   },
   {
    "id": "bm1-15",
    "q": {
     "en": "If ρ(A) ≠ ρ(A,B), the system is",
     "ta": "If ρ(A) ≠ ρ(A,B), the system is"
    },
    "options": [
     {
      "text": {
       "en": "Consistent with infinitely many solutions",
       "ta": "Consistent with infinitely many solutions"
      },
      "whyWrong": {
       "en": "Infinitely many needs ρ(A) = ρ(A,B) < unknowns.",
       "ta": "Infinitely many needs ρ(A) = ρ(A,B) < unknowns."
      }
     },
     {
      "text": {
       "en": "Consistent with a unique solution",
       "ta": "Consistent with a unique solution"
      },
      "whyWrong": {
       "en": "A unique solution needs ρ(A) = ρ(A,B) = unknowns.",
       "ta": "A unique solution needs ρ(A) = ρ(A,B) = unknowns."
      }
     },
     {
      "text": {
       "en": "Inconsistent",
       "ta": "Inconsistent"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Consistent",
       "ta": "Consistent"
      },
      "whyWrong": {
       "en": "Consistent needs ρ(A) = ρ(A,B).",
       "ta": "Consistent needs ρ(A) = ρ(A,B)."
      }
     }
    ],
    "correctText": {
     "en": "Inconsistent",
     "ta": "Inconsistent"
    },
    "explanation": {
     "en": "Unequal ranks mean there is no solution.",
     "ta": "Unequal ranks mean there is no solution."
    },
    "fixed": true
   },
   {
    "id": "bm1-16",
    "q": {
     "en": "In a transition probability matrix, all entries are greater than or equal to",
     "ta": "In a transition probability matrix, all entries are greater than or equal to"
    },
    "options": [
     {
      "text": {
       "en": "2",
       "ta": "2"
      },
      "whyWrong": {
       "en": "Entries can be smaller than 2; none can even exceed 1.",
       "ta": "Entries can be smaller than 2; none can even exceed 1."
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "1 is the maximum value and also each row total.",
       "ta": "1 is the maximum value and also each row total."
      }
     },
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "3",
       "ta": "3"
      },
      "whyWrong": {
       "en": "Entries can be below 3; none exceeds 1.",
       "ta": "Entries can be below 3; none exceeds 1."
      }
     }
    ],
    "correctText": {
     "en": "0",
     "ta": "0"
    },
    "explanation": {
     "en": "Probabilities cannot be negative.",
     "ta": "Probabilities cannot be negative."
    },
    "fixed": true
   },
   {
    "id": "bm1-17",
    "q": {
     "en": "AX = B with n variables has a unique solution only when",
     "ta": "AX = B with n variables has a unique solution only when"
    },
    "options": [
     {
      "text": {
       "en": "ρ(A) = ρ(A,B) > n",
       "ta": "ρ(A) = ρ(A,B) > n"
      },
      "whyWrong": {
       "en": "Rank cannot exceed the number of variables n.",
       "ta": "Rank cannot exceed the number of variables n."
      }
     },
     {
      "text": {
       "en": "ρ(A) = ρ(A,B) = n",
       "ta": "ρ(A) = ρ(A,B) = n"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "ρ(A) = ρ(A,B) < n",
       "ta": "ρ(A) = ρ(A,B) < n"
      },
      "whyWrong": {
       "en": "Equal ranks below n give infinitely many solutions.",
       "ta": "Equal ranks below n give infinitely many solutions."
      }
     },
     {
      "text": {
       "en": "None of these",
       "ta": "None of these"
      },
      "whyWrong": {
       "en": "The correct condition is listed.",
       "ta": "The correct condition is listed."
      }
     }
    ],
    "correctText": {
     "en": "ρ(A) = ρ(A,B) = n",
     "ta": "ρ(A) = ρ(A,B) = n"
    },
    "explanation": {
     "en": "Both ranks must equal n.",
     "ta": "Both ranks must equal n."
    },
    "fixed": true
   },
   {
    "id": "bm1-18",
    "q": {
     "en": "The system 4x + 6y = 5, 6x + 9y = 7 has",
     "ta": "The system 4x + 6y = 5, 6x + 9y = 7 has"
    },
    "options": [
     {
      "text": {
       "en": "A unique solution",
       "ta": "A unique solution"
      },
      "whyWrong": {
       "en": "A unique solution needs a non-zero determinant; here it is 0.",
       "ta": "A unique solution needs a non-zero determinant; here it is 0."
      }
     },
     {
      "text": {
       "en": "No solution",
       "ta": "No solution"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Infinitely many solutions",
       "ta": "Infinitely many solutions"
      },
      "whyWrong": {
       "en": "Infinitely many needs the two lines to coincide.",
       "ta": "Infinitely many needs the two lines to coincide."
      }
     },
     {
      "text": {
       "en": "None of these",
       "ta": "None of these"
      },
      "whyWrong": {
       "en": "The correct answer is listed.",
       "ta": "The correct answer is listed."
      }
     }
    ],
    "correctText": {
     "en": "No solution",
     "ta": "No solution"
    },
    "explanation": {
     "en": "2x + 3y cannot be both 5/2 and 7/3.",
     "ta": "2x + 3y cannot be both 5/2 and 7/3."
    },
    "fixed": true
   },
   {
    "id": "bm1-19",
    "q": {
     "en": "x+2y+3z=1, 2x+y+3z=2, 5x+5y+9z=4 has",
     "ta": "x+2y+3z=1, 2x+y+3z=2, 5x+5y+9z=4 has"
    },
    "options": [
     {
      "text": {
       "en": "Only one solution",
       "ta": "Only one solution"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Infinitely many solutions",
       "ta": "Infinitely many solutions"
      },
      "whyWrong": {
       "en": "Infinitely many needs determinant 0.",
       "ta": "Infinitely many needs determinant 0."
      }
     },
     {
      "text": {
       "en": "No solution",
       "ta": "No solution"
      },
      "whyWrong": {
       "en": "No solution is possible only if determinant is 0.",
       "ta": "No solution is possible only if determinant is 0."
      }
     },
     {
      "text": {
       "en": "None of these",
       "ta": "None of these"
      },
      "whyWrong": {
       "en": "The correct answer is listed.",
       "ta": "The correct answer is listed."
      }
     }
    ],
    "correctText": {
     "en": "Only one solution",
     "ta": "Only one solution"
    },
    "explanation": {
     "en": "The coefficient determinant is 3 ≠ 0.",
     "ta": "The coefficient determinant is 3 ≠ 0."
    },
    "fixed": true
   },
   {
    "id": "bm1-20",
    "q": {
     "en": "If |A| ≠ 0, then A is",
     "ta": "If |A| ≠ 0, then A is"
    },
    "options": [
     {
      "text": {
       "en": "Non-singular matrix",
       "ta": "Non-singular matrix"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Singular matrix",
       "ta": "Singular matrix"
      },
      "whyWrong": {
       "en": "A singular matrix has |A| = 0.",
       "ta": "A singular matrix has |A| = 0."
      }
     },
     {
      "text": {
       "en": "Zero matrix",
       "ta": "Zero matrix"
      },
      "whyWrong": {
       "en": "A zero matrix has all entries 0, so |A| = 0.",
       "ta": "A zero matrix has all entries 0, so |A| = 0."
      }
     },
     {
      "text": {
       "en": "None of these",
       "ta": "None of these"
      },
      "whyWrong": {
       "en": "The correct answer is listed.",
       "ta": "The correct answer is listed."
      }
     }
    ],
    "correctText": {
     "en": "Non-singular matrix",
     "ta": "Non-singular matrix"
    },
    "explanation": {
     "en": "A non-zero determinant means non-singular.",
     "ta": "A non-zero determinant means non-singular."
    },
    "fixed": true
   },
   {
    "id": "bm1-21",
    "q": {
     "en": "x+y+z=2, 2x+y−z=3, 3x+2y+kz=4 has a unique solution if k ≠",
     "ta": "x+y+z=2, 2x+y−z=3, 3x+2y+kz=4 has a unique solution if k ≠"
    },
    "options": [
     {
      "text": {
       "en": "4",
       "ta": "4"
      },
      "whyWrong": {
       "en": "k = 4 gives determinant −4, still a unique solution.",
       "ta": "k = 4 gives determinant −4, still a unique solution."
      }
     },
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "-4",
       "ta": "-4"
      },
      "whyWrong": {
       "en": "k = −4 gives determinant 4, still unique.",
       "ta": "k = −4 gives determinant 4, still unique."
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "k = 1 gives determinant −1, still unique.",
       "ta": "k = 1 gives determinant −1, still unique."
      }
     }
    ],
    "correctText": {
     "en": "0",
     "ta": "0"
    },
    "explanation": {
     "en": "Determinant = −k, so k ≠ 0.",
     "ta": "Determinant = −k, so k ≠ 0."
    },
    "fixed": true
   },
   {
    "id": "bm1-22",
    "q": {
     "en": "Cramer’s rule gives a unique solution only when",
     "ta": "Cramer’s rule gives a unique solution only when"
    },
    "options": [
     {
      "text": {
       "en": "Δz ≠ 0",
       "ta": "Δz ≠ 0"
      },
      "whyWrong": {
       "en": "Δz is the numerator for z; it may be zero.",
       "ta": "Δz is the numerator for z; it may be zero."
      }
     },
     {
      "text": {
       "en": "Δx ≠ 0",
       "ta": "Δx ≠ 0"
      },
      "whyWrong": {
       "en": "Δx is the numerator for x; it may be zero.",
       "ta": "Δx is the numerator for x; it may be zero."
      }
     },
     {
      "text": {
       "en": "Δ ≠ 0",
       "ta": "Δ ≠ 0"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Δy ≠ 0",
       "ta": "Δy ≠ 0"
      },
      "whyWrong": {
       "en": "Δy is the numerator for y; it may be zero.",
       "ta": "Δy is the numerator for y; it may be zero."
      }
     }
    ],
    "correctText": {
     "en": "Δ ≠ 0",
     "ta": "Δ ≠ 0"
    },
    "explanation": {
     "en": "We divide by Δ, so Δ ≠ 0.",
     "ta": "We divide by Δ, so Δ ≠ 0."
    },
    "fixed": true
   },
   {
    "id": "bm1-23",
    "q": {
     "en": "a₁/x + b₁/y = c₁, a₂/x + b₂/y = c₂; Δ₁=|a₁ b₁; a₂ b₂|, Δ₂=|b₁ c₁; b₂ c₂|, Δ₃=|c₁ a₁; c₂ a₂|. Then (x, y) is",
     "ta": "a₁/x + b₁/y = c₁, a₂/x + b₂/y = c₂; Δ₁=|a₁ b₁; a₂ b₂|, Δ₂=|b₁ c₁; b₂ c₂|, Δ₃=|c₁ a₁; c₂ a₂|. Then (x, y) is"
    },
    "options": [
     {
      "text": {
       "en": "(Δ₂/Δ₁, Δ₃/Δ₁)",
       "ta": "(Δ₂/Δ₁, Δ₃/Δ₁)"
      },
      "whyWrong": {
       "en": "This ignores the column order and signs of Cramer’s rule.",
       "ta": "This ignores the column order and signs of Cramer’s rule."
      }
     },
     {
      "text": {
       "en": "(Δ₃/Δ₁, Δ₂/Δ₁)",
       "ta": "(Δ₃/Δ₁, Δ₂/Δ₁)"
      },
      "whyWrong": {
       "en": "These are not reciprocals with the correct signs.",
       "ta": "These are not reciprocals with the correct signs."
      }
     },
     {
      "text": {
       "en": "(Δ₁/Δ₂, Δ₁/Δ₃)",
       "ta": "(Δ₁/Δ₂, Δ₁/Δ₃)"
      },
      "whyWrong": {
       "en": "The negative signs are missing.",
       "ta": "The negative signs are missing."
      }
     },
     {
      "text": {
       "en": "(−Δ₁/Δ₂, −Δ₁/Δ₃)",
       "ta": "(−Δ₁/Δ₂, −Δ₁/Δ₃)"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "(−Δ₁/Δ₂, −Δ₁/Δ₃)",
     "ta": "(−Δ₁/Δ₂, −Δ₁/Δ₃)"
    },
    "explanation": {
     "en": "1/x = −Δ₂/Δ₁ and 1/y = −Δ₃/Δ₁; take reciprocals.",
     "ta": "1/x = −Δ₂/Δ₁ and 1/y = −Δ₃/Δ₁; take reciprocals."
    },
    "fixed": true
   },
   {
    "id": "bm1-24",
    "q": {
     "en": "If A is n×n, |A| = 3 and |adj A| = 243, then n is",
     "ta": "If A is n×n, |A| = 3 and |adj A| = 243, then n is"
    },
    "options": [
     {
      "text": {
       "en": "4",
       "ta": "4"
      },
      "whyWrong": {
       "en": "n = 4 gives |adj A| = 27.",
       "ta": "n = 4 gives |adj A| = 27."
      }
     },
     {
      "text": {
       "en": "5",
       "ta": "5"
      },
      "whyWrong": {
       "en": "n = 5 gives |adj A| = 81.",
       "ta": "n = 5 gives |adj A| = 81."
      }
     },
     {
      "text": {
       "en": "6",
       "ta": "6"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "7",
       "ta": "7"
      },
      "whyWrong": {
       "en": "n = 7 gives |adj A| = 729.",
       "ta": "n = 7 gives |adj A| = 729."
      }
     }
    ],
    "correctText": {
     "en": "6",
     "ta": "6"
    },
    "explanation": {
     "en": "|adj A| = |A|ⁿ⁻¹: 3ⁿ⁻¹ = 3⁵, so n = 6.",
     "ta": "|adj A| = |A|ⁿ⁻¹: 3ⁿ⁻¹ = 3⁵, so n = 6."
    },
    "fixed": true
   },
   {
    "id": "bm1-25",
    "q": {
     "en": "Rank of a null matrix is",
     "ta": "Rank of a null matrix is"
    },
    "options": [
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "-1",
       "ta": "-1"
      },
      "whyWrong": {
       "en": "Rank can never be negative.",
       "ta": "Rank can never be negative."
      }
     },
     {
      "text": {
       "en": "∞",
       "ta": "∞"
      },
      "whyWrong": {
       "en": "Rank is always finite.",
       "ta": "Rank is always finite."
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "1 is the rank of a non-zero matrix with proportional rows.",
       "ta": "1 is the rank of a non-zero matrix with proportional rows."
      }
     }
    ],
    "correctText": {
     "en": "0",
     "ta": "0"
    },
    "explanation": {
     "en": "It has no non-zero minor.",
     "ta": "It has no non-zero minor."
    },
    "fixed": true
   }
  ]
 },
 {
  "num": 2,
  "en": "Integral Calculus – I",
  "ta": "Integral Calculus – I",
  "bookBack": [
   {
    "id": "bm2-1",
    "q": {
     "en": "∫ (1/x³) dx is",
     "ta": "∫ (1/x³) dx is"
    },
    "options": [
     {
      "text": {
       "en": "−3/x² + c",
       "ta": "−3/x² + c"
      },
      "whyWrong": {
       "en": "Its derivative is 6/x³, not the given function.",
       "ta": "Its derivative is 6/x³, not the given function."
      }
     },
     {
      "text": {
       "en": "−1/(2x²) + c",
       "ta": "−1/(2x²) + c"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "−1/(3x²) + c",
       "ta": "−1/(3x²) + c"
      },
      "whyWrong": {
       "en": "Its derivative is 2/(3x³), not the given function.",
       "ta": "Its derivative is 2/(3x³), not the given function."
      }
     },
     {
      "text": {
       "en": "−2/x² + c",
       "ta": "−2/x² + c"
      },
      "whyWrong": {
       "en": "Its derivative is 4/x³, not the given function.",
       "ta": "Its derivative is 4/x³, not the given function."
      }
     }
    ],
    "correctText": {
     "en": "−1/(2x²) + c",
     "ta": "−1/(2x²) + c"
    },
    "explanation": {
     "en": "∫x⁻³ = x⁻²/(−2).",
     "ta": "∫x⁻³ = x⁻²/(−2)."
    },
    "fixed": true
   },
   {
    "id": "bm2-2",
    "q": {
     "en": "∫ 2ˣ dx is",
     "ta": "∫ 2ˣ dx is"
    },
    "options": [
     {
      "text": {
       "en": "2ˣ log 2 + c",
       "ta": "2ˣ log 2 + c"
      },
      "whyWrong": {
       "en": "Its derivative is 2ˣ(log 2)², not the given function.",
       "ta": "Its derivative is 2ˣ(log 2)², not the given function."
      }
     },
     {
      "text": {
       "en": "2ˣ + c",
       "ta": "2ˣ + c"
      },
      "whyWrong": {
       "en": "Its derivative is 2ˣ log 2, not the given function.",
       "ta": "Its derivative is 2ˣ log 2, not the given function."
      }
     },
     {
      "text": {
       "en": "2ˣ/log 2 + c",
       "ta": "2ˣ/log 2 + c"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "log 2/2ˣ + c",
       "ta": "log 2/2ˣ + c"
      },
      "whyWrong": {
       "en": "Its derivative is −(log 2)²/2ˣ, not the given function.",
       "ta": "Its derivative is −(log 2)²/2ˣ, not the given function."
      }
     }
    ],
    "correctText": {
     "en": "2ˣ/log 2 + c",
     "ta": "2ˣ/log 2 + c"
    },
    "explanation": {
     "en": "∫aˣ = aˣ/log a.",
     "ta": "∫aˣ = aˣ/log a."
    },
    "fixed": true
   },
   {
    "id": "bm2-3",
    "q": {
     "en": "∫ (sin 2x/2 sin x) dx is",
     "ta": "∫ (sin 2x/2 sin x) dx is"
    },
    "options": [
     {
      "text": {
       "en": "sin x + c",
       "ta": "sin x + c"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "½ sin x + c",
       "ta": "½ sin x + c"
      },
      "whyWrong": {
       "en": "Its derivative is ½ cos x, not the given function.",
       "ta": "Its derivative is ½ cos x, not the given function."
      }
     },
     {
      "text": {
       "en": "cos x + c",
       "ta": "cos x + c"
      },
      "whyWrong": {
       "en": "Its derivative is −sin x, not the given function.",
       "ta": "Its derivative is −sin x, not the given function."
      }
     },
     {
      "text": {
       "en": "½ cos x + c",
       "ta": "½ cos x + c"
      },
      "whyWrong": {
       "en": "Its derivative is −½ sin x, not the given function.",
       "ta": "Its derivative is −½ sin x, not the given function."
      }
     }
    ],
    "correctText": {
     "en": "sin x + c",
     "ta": "sin x + c"
    },
    "explanation": {
     "en": "sin 2x = 2 sin x cos x, so integrate cos x.",
     "ta": "sin 2x = 2 sin x cos x, so integrate cos x."
    },
    "fixed": true
   },
   {
    "id": "bm2-4",
    "q": {
     "en": "∫ (sin 5x − sin x)/cos 3x dx is",
     "ta": "∫ (sin 5x − sin x)/cos 3x dx is"
    },
    "options": [
     {
      "text": {
       "en": "cos 2x + c",
       "ta": "cos 2x + c"
      },
      "whyWrong": {
       "en": "Its derivative is −2 sin 2x, not the given function.",
       "ta": "Its derivative is −2 sin 2x, not the given function."
      }
     },
     {
      "text": {
       "en": "−cos 2x + c",
       "ta": "−cos 2x + c"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "−¼ cos 2x + c",
       "ta": "−¼ cos 2x + c"
      },
      "whyWrong": {
       "en": "Its derivative is ½ sin 2x, not the given function.",
       "ta": "Its derivative is ½ sin 2x, not the given function."
      }
     },
     {
      "text": {
       "en": "−4 cos 2x + c",
       "ta": "−4 cos 2x + c"
      },
      "whyWrong": {
       "en": "Its derivative is 8 sin 2x, not the given function.",
       "ta": "Its derivative is 8 sin 2x, not the given function."
      }
     }
    ],
    "correctText": {
     "en": "−cos 2x + c",
     "ta": "−cos 2x + c"
    },
    "explanation": {
     "en": "sin 5x − sin x = 2 cos 3x sin 2x; ∫2 sin 2x = −cos 2x.",
     "ta": "sin 5x − sin x = 2 cos 3x sin 2x; ∫2 sin 2x = −cos 2x."
    },
    "fixed": true
   },
   {
    "id": "bm2-5",
    "q": {
     "en": "∫ (log x/x) dx is",
     "ta": "∫ (log x/x) dx is"
    },
    "options": [
     {
      "text": {
       "en": "½(log x)² + c",
       "ta": "½(log x)² + c"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "−½(log x)² + c",
       "ta": "−½(log x)² + c"
      },
      "whyWrong": {
       "en": "Its derivative is −log x/x, not the given function.",
       "ta": "Its derivative is −log x/x, not the given function."
      }
     },
     {
      "text": {
       "en": "2/x² + c",
       "ta": "2/x² + c"
      },
      "whyWrong": {
       "en": "Its derivative is −4/x³, not the given function.",
       "ta": "Its derivative is −4/x³, not the given function."
      }
     },
     {
      "text": {
       "en": "−2/x² + c",
       "ta": "−2/x² + c"
      },
      "whyWrong": {
       "en": "Its derivative is 4/x³, not the given function.",
       "ta": "Its derivative is 4/x³, not the given function."
      }
     }
    ],
    "correctText": {
     "en": "½(log x)² + c",
     "ta": "½(log x)² + c"
    },
    "explanation": {
     "en": "Put t = log x.",
     "ta": "Put t = log x."
    },
    "fixed": true
   },
   {
    "id": "bm2-6",
    "q": {
     "en": "∫ eˣ/√(1+eˣ) dx is",
     "ta": "∫ eˣ/√(1+eˣ) dx is"
    },
    "options": [
     {
      "text": {
       "en": "eˣ/√(1+eˣ) + c",
       "ta": "eˣ/√(1+eˣ) + c"
      },
      "whyWrong": {
       "en": "Its derivative is eˣ(eˣ+2)/(2(1+eˣ)^(3/2)), not the given function.",
       "ta": "Its derivative is eˣ(eˣ+2)/(2(1+eˣ)^(3/2)), not the given function."
      }
     },
     {
      "text": {
       "en": "2√(1+eˣ) + c",
       "ta": "2√(1+eˣ) + c"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "√(1+eˣ) + c",
       "ta": "√(1+eˣ) + c"
      },
      "whyWrong": {
       "en": "Its derivative is eˣ/(2√(1+eˣ)), not the given function.",
       "ta": "Its derivative is eˣ/(2√(1+eˣ)), not the given function."
      }
     },
     {
      "text": {
       "en": "eˣ√(1+eˣ) + c",
       "ta": "eˣ√(1+eˣ) + c"
      },
      "whyWrong": {
       "en": "Its derivative is eˣ(3eˣ+2)/(2√(1+eˣ)), not the given function.",
       "ta": "Its derivative is eˣ(3eˣ+2)/(2√(1+eˣ)), not the given function."
      }
     }
    ],
    "correctText": {
     "en": "2√(1+eˣ) + c",
     "ta": "2√(1+eˣ) + c"
    },
    "explanation": {
     "en": "Put t = 1 + eˣ.",
     "ta": "Put t = 1 + eˣ."
    },
    "fixed": true
   },
   {
    "id": "bm2-7",
    "q": {
     "en": "∫ √(eˣ) dx is",
     "ta": "∫ √(eˣ) dx is"
    },
    "options": [
     {
      "text": {
       "en": "√(eˣ) + c",
       "ta": "√(eˣ) + c"
      },
      "whyWrong": {
       "en": "Its derivative is ½√(eˣ), not the given function.",
       "ta": "Its derivative is ½√(eˣ), not the given function."
      }
     },
     {
      "text": {
       "en": "2√(eˣ) + c",
       "ta": "2√(eˣ) + c"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "½√(eˣ) + c",
       "ta": "½√(eˣ) + c"
      },
      "whyWrong": {
       "en": "Its derivative is ¼√(eˣ), not the given function.",
       "ta": "Its derivative is ¼√(eˣ), not the given function."
      }
     },
     {
      "text": {
       "en": "1/(2√(eˣ)) + c",
       "ta": "1/(2√(eˣ)) + c"
      },
      "whyWrong": {
       "en": "Its derivative is −1/(4√(eˣ)), not the given function.",
       "ta": "Its derivative is −1/(4√(eˣ)), not the given function."
      }
     }
    ],
    "correctText": {
     "en": "2√(eˣ) + c",
     "ta": "2√(eˣ) + c"
    },
    "explanation": {
     "en": "√(eˣ) = e^(x/2).",
     "ta": "√(eˣ) = e^(x/2)."
    },
    "fixed": true
   },
   {
    "id": "bm2-8",
    "q": {
     "en": "∫ e²ˣ(2x² + 2x) dx is",
     "ta": "∫ e²ˣ(2x² + 2x) dx is"
    },
    "options": [
     {
      "text": {
       "en": "e²ˣx² + c",
       "ta": "e²ˣx² + c"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "xe²ˣ + c",
       "ta": "xe²ˣ + c"
      },
      "whyWrong": {
       "en": "Its derivative is e²ˣ(2x+1), not the given function.",
       "ta": "Its derivative is e²ˣ(2x+1), not the given function."
      }
     },
     {
      "text": {
       "en": "2x²e² + c",
       "ta": "2x²e² + c"
      },
      "whyWrong": {
       "en": "Its derivative is 4xe², not the given function.",
       "ta": "Its derivative is 4xe², not the given function."
      }
     },
     {
      "text": {
       "en": "x²eˣ/2 + c",
       "ta": "x²eˣ/2 + c"
      },
      "whyWrong": {
       "en": "Its derivative is eˣ(x²+2x)/2, not the given function.",
       "ta": "Its derivative is eˣ(x²+2x)/2, not the given function."
      }
     }
    ],
    "correctText": {
     "en": "e²ˣx² + c",
     "ta": "e²ˣx² + c"
    },
    "explanation": {
     "en": "d/dx (x²e²ˣ) gives the integrand.",
     "ta": "d/dx (x²e²ˣ) gives the integrand."
    },
    "fixed": true
   },
   {
    "id": "bm2-9",
    "q": {
     "en": "∫ eˣ/(eˣ+1) dx is",
     "ta": "∫ eˣ/(eˣ+1) dx is"
    },
    "options": [
     {
      "text": {
       "en": "log|eˣ/(eˣ+1)| + c",
       "ta": "log|eˣ/(eˣ+1)| + c"
      },
      "whyWrong": {
       "en": "Its derivative is 1/(eˣ+1), not the given function.",
       "ta": "Its derivative is 1/(eˣ+1), not the given function."
      }
     },
     {
      "text": {
       "en": "log|(eˣ+1)/eˣ| + c",
       "ta": "log|(eˣ+1)/eˣ| + c"
      },
      "whyWrong": {
       "en": "Its derivative is −1/(eˣ+1), not the given function.",
       "ta": "Its derivative is −1/(eˣ+1), not the given function."
      }
     },
     {
      "text": {
       "en": "log|eˣ| + c",
       "ta": "log|eˣ| + c"
      },
      "whyWrong": {
       "en": "Its derivative is 1, not the given function.",
       "ta": "Its derivative is 1, not the given function."
      }
     },
     {
      "text": {
       "en": "log|eˣ+1| + c",
       "ta": "log|eˣ+1| + c"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "log|eˣ+1| + c",
     "ta": "log|eˣ+1| + c"
    },
    "explanation": {
     "en": "∫f′(x)/f(x) = log|f(x)|.",
     "ta": "∫f′(x)/f(x) = log|f(x)|."
    },
    "fixed": true
   },
   {
    "id": "bm2-10",
    "q": {
     "en": "∫ [9/(x−3) − 1/(x+1)] dx is",
     "ta": "∫ [9/(x−3) − 1/(x+1)] dx is"
    },
    "options": [
     {
      "text": {
       "en": "log|x−3| − log|x+1| + c",
       "ta": "log|x−3| − log|x+1| + c"
      },
      "whyWrong": {
       "en": "Its derivative is 1/(x−3) − 1/(x+1), not the given function.",
       "ta": "Its derivative is 1/(x−3) − 1/(x+1), not the given function."
      }
     },
     {
      "text": {
       "en": "log|x−3| + log|x+1| + c",
       "ta": "log|x−3| + log|x+1| + c"
      },
      "whyWrong": {
       "en": "Its derivative is 1/(x−3) + 1/(x+1), not the given function.",
       "ta": "Its derivative is 1/(x−3) + 1/(x+1), not the given function."
      }
     },
     {
      "text": {
       "en": "9 log|x−3| − log|x+1| + c",
       "ta": "9 log|x−3| − log|x+1| + c"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "9 log|x−3| + log|x+1| + c",
       "ta": "9 log|x−3| + log|x+1| + c"
      },
      "whyWrong": {
       "en": "Its derivative is 9/(x−3) + 1/(x+1), not the given function.",
       "ta": "Its derivative is 9/(x−3) + 1/(x+1), not the given function."
      }
     }
    ],
    "correctText": {
     "en": "9 log|x−3| − log|x+1| + c",
     "ta": "9 log|x−3| − log|x+1| + c"
    },
    "explanation": {
     "en": "Integrate term by term.",
     "ta": "Integrate term by term."
    },
    "fixed": true
   },
   {
    "id": "bm2-11",
    "q": {
     "en": "∫ 2x³/(4+x⁴) dx is",
     "ta": "∫ 2x³/(4+x⁴) dx is"
    },
    "options": [
     {
      "text": {
       "en": "log|4+x⁴| + c",
       "ta": "log|4+x⁴| + c"
      },
      "whyWrong": {
       "en": "Its derivative is 4x³/(4+x⁴), not the given function.",
       "ta": "Its derivative is 4x³/(4+x⁴), not the given function."
      }
     },
     {
      "text": {
       "en": "½ log|4+x⁴| + c",
       "ta": "½ log|4+x⁴| + c"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "¼ log|4+x⁴| + c",
       "ta": "¼ log|4+x⁴| + c"
      },
      "whyWrong": {
       "en": "Its derivative is x³/(4+x⁴), not the given function.",
       "ta": "Its derivative is x³/(4+x⁴), not the given function."
      }
     },
     {
      "text": {
       "en": "log|2x³/(4+x⁴)| + c",
       "ta": "log|2x³/(4+x⁴)| + c"
      },
      "whyWrong": {
       "en": "Its derivative is 3/x − 4x³/(4+x⁴), not the given function.",
       "ta": "Its derivative is 3/x − 4x³/(4+x⁴), not the given function."
      }
     }
    ],
    "correctText": {
     "en": "½ log|4+x⁴| + c",
     "ta": "½ log|4+x⁴| + c"
    },
    "explanation": {
     "en": "2x³ is half of 4x³.",
     "ta": "2x³ is half of 4x³."
    },
    "fixed": true
   },
   {
    "id": "bm2-12",
    "q": {
     "en": "∫ 1/√(x²−36) dx is",
     "ta": "∫ 1/√(x²−36) dx is"
    },
    "options": [
     {
      "text": {
       "en": "√(x²−36) + c",
       "ta": "√(x²−36) + c"
      },
      "whyWrong": {
       "en": "Its derivative is x/√(x²−36), not the given function.",
       "ta": "Its derivative is x/√(x²−36), not the given function."
      }
     },
     {
      "text": {
       "en": "log|x+√(x²−36)| + c",
       "ta": "log|x+√(x²−36)| + c"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "log|x−√(x²−36)| + c",
       "ta": "log|x−√(x²−36)| + c"
      },
      "whyWrong": {
       "en": "Its derivative is −1/√(x²−36), not the given function.",
       "ta": "Its derivative is −1/√(x²−36), not the given function."
      }
     },
     {
      "text": {
       "en": "log|x²+√(x²−36)| + c",
       "ta": "log|x²+√(x²−36)| + c"
      },
      "whyWrong": {
       "en": "Its derivative is (2x + x/√(x²−36))/(x²+√(x²−36)), not the given function.",
       "ta": "Its derivative is (2x + x/√(x²−36))/(x²+√(x²−36)), not the given function."
      }
     }
    ],
    "correctText": {
     "en": "log|x+√(x²−36)| + c",
     "ta": "log|x+√(x²−36)| + c"
    },
    "explanation": {
     "en": "Standard formula for 1/√(x²−a²).",
     "ta": "Standard formula for 1/√(x²−a²)."
    },
    "fixed": true
   },
   {
    "id": "bm2-13",
    "q": {
     "en": "∫ (2x+3)/√(x²+3x+2) dx is",
     "ta": "∫ (2x+3)/√(x²+3x+2) dx is"
    },
    "options": [
     {
      "text": {
       "en": "√(x²+3x+2) + c",
       "ta": "√(x²+3x+2) + c"
      },
      "whyWrong": {
       "en": "Its derivative is (2x+3)/(2√(x²+3x+2)), not the given function.",
       "ta": "Its derivative is (2x+3)/(2√(x²+3x+2)), not the given function."
      }
     },
     {
      "text": {
       "en": "2√(x²+3x+2) + c",
       "ta": "2√(x²+3x+2) + c"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "log(x²+3x+2) + c",
       "ta": "log(x²+3x+2) + c"
      },
      "whyWrong": {
       "en": "Its derivative is (2x+3)/(x²+3x+2), not the given function.",
       "ta": "Its derivative is (2x+3)/(x²+3x+2), not the given function."
      }
     },
     {
      "text": {
       "en": "⅔(x²+3x+2)^(3/2) + c",
       "ta": "⅔(x²+3x+2)^(3/2) + c"
      },
      "whyWrong": {
       "en": "Its derivative is (2x+3)√(x²+3x+2), not the given function.",
       "ta": "Its derivative is (2x+3)√(x²+3x+2), not the given function."
      }
     }
    ],
    "correctText": {
     "en": "2√(x²+3x+2) + c",
     "ta": "2√(x²+3x+2) + c"
    },
    "explanation": {
     "en": "∫f′/√f = 2√f.",
     "ta": "∫f′/√f = 2√f."
    },
    "fixed": true
   },
   {
    "id": "bm2-14",
    "q": {
     "en": "∫₀¹ (2x+1) dx is",
     "ta": "∫₀¹ (2x+1) dx is"
    },
    "options": [
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "1 is only ∫₀¹ 1 dx.",
       "ta": "1 is only ∫₀¹ 1 dx."
      }
     },
     {
      "text": {
       "en": "2",
       "ta": "2"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "3",
       "ta": "3"
      },
      "whyWrong": {
       "en": "3 is the value of 2x+1 at x=1.",
       "ta": "3 is the value of 2x+1 at x=1."
      }
     },
     {
      "text": {
       "en": "4",
       "ta": "4"
      },
      "whyWrong": {
       "en": "4 is not [x²+x] at 1.",
       "ta": "4 is not [x²+x] at 1."
      }
     }
    ],
    "correctText": {
     "en": "2",
     "ta": "2"
    },
    "explanation": {
     "en": "[x² + x] from 0 to 1 = 2.",
     "ta": "[x² + x] from 0 to 1 = 2."
    },
    "fixed": true
   },
   {
    "id": "bm2-15",
    "q": {
     "en": "∫₂⁴ dx/x is",
     "ta": "∫₂⁴ dx/x is"
    },
    "options": [
     {
      "text": {
       "en": "log 4",
       "ta": "log 4"
      },
      "whyWrong": {
       "en": "log 4 ignores the lower limit.",
       "ta": "log 4 ignores the lower limit."
      }
     },
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "0 needs equal limits.",
       "ta": "0 needs equal limits."
      }
     },
     {
      "text": {
       "en": "log 2",
       "ta": "log 2"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "log 8",
       "ta": "log 8"
      },
      "whyWrong": {
       "en": "log 8 adds the logs.",
       "ta": "log 8 adds the logs."
      }
     }
    ],
    "correctText": {
     "en": "log 2",
     "ta": "log 2"
    },
    "explanation": {
     "en": "log 4 − log 2 = log 2.",
     "ta": "log 4 − log 2 = log 2."
    },
    "fixed": true
   },
   {
    "id": "bm2-16",
    "q": {
     "en": "∫₀^∞ e^(−2x) dx is",
     "ta": "∫₀^∞ e^(−2x) dx is"
    },
    "options": [
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "The area is positive, not 0.",
       "ta": "The area is positive, not 0."
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "1 is ∫e^(−x).",
       "ta": "1 is ∫e^(−x)."
      }
     },
     {
      "text": {
       "en": "2",
       "ta": "2"
      },
      "whyWrong": {
       "en": "2 multiplies by 2 instead of dividing.",
       "ta": "2 multiplies by 2 instead of dividing."
      }
     },
     {
      "text": {
       "en": "1/2",
       "ta": "1/2"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "1/2",
     "ta": "1/2"
    },
    "explanation": {
     "en": "[−e^(−2x)/2] = 1/2.",
     "ta": "[−e^(−2x)/2] = 1/2."
    },
    "fixed": true
   },
   {
    "id": "bm2-17",
    "q": {
     "en": "∫₋₁¹ x³e^(x⁴) dx is",
     "ta": "∫₋₁¹ x³e^(x⁴) dx is"
    },
    "options": [
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "The two halves cancel, not 1.",
       "ta": "The two halves cancel, not 1."
      }
     },
     {
      "text": {
       "en": "2∫₀¹x³e^(x⁴)dx",
       "ta": "2∫₀¹x³e^(x⁴)dx"
      },
      "whyWrong": {
       "en": "2∫₀ᵃ applies to even functions.",
       "ta": "2∫₀ᵃ applies to even functions."
      }
     },
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "e^(x⁴)",
       "ta": "e^(x⁴)"
      },
      "whyWrong": {
       "en": "A definite integral is a number.",
       "ta": "A definite integral is a number."
      }
     }
    ],
    "correctText": {
     "en": "0",
     "ta": "0"
    },
    "explanation": {
     "en": "The function is odd.",
     "ta": "The function is odd."
    },
    "fixed": true
   },
   {
    "id": "bm2-18",
    "q": {
     "en": "a<c<b: ∫ₐᶜ f dx + ∫꜀ᵇ f dx is",
     "ta": "a<c<b: ∫ₐᶜ f dx + ∫꜀ᵇ f dx is"
    },
    "options": [
     {
      "text": {
       "en": "∫ₐᵇf − ∫ₐᶜf",
       "ta": "∫ₐᵇf − ∫ₐᶜf"
      },
      "whyWrong": {
       "en": "This equals ∫꜀ᵇ f only.",
       "ta": "This equals ∫꜀ᵇ f only."
      }
     },
     {
      "text": {
       "en": "∫ₐᶜf − ∫ₐᵇf",
       "ta": "∫ₐᶜf − ∫ₐᵇf"
      },
      "whyWrong": {
       "en": "This equals −∫꜀ᵇ f.",
       "ta": "This equals −∫꜀ᵇ f."
      }
     },
     {
      "text": {
       "en": "∫ₐᵇf",
       "ta": "∫ₐᵇf"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "0 is true for equal limits.",
       "ta": "0 is true for equal limits."
      }
     }
    ],
    "correctText": {
     "en": "∫ₐᵇf",
     "ta": "∫ₐᵇf"
    },
    "explanation": {
     "en": "Additive property of definite integrals.",
     "ta": "Additive property of definite integrals."
    },
    "fixed": true
   },
   {
    "id": "bm2-19",
    "q": {
     "en": "∫ cos x dx (−π/2 to π/2) is",
     "ta": "∫ cos x dx (−π/2 to π/2) is"
    },
    "options": [
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "0 applies to odd functions; cos is even.",
       "ta": "0 applies to odd functions; cos is even."
      }
     },
     {
      "text": {
       "en": "2",
       "ta": "2"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "1 is only half the interval.",
       "ta": "1 is only half the interval."
      }
     },
     {
      "text": {
       "en": "4",
       "ta": "4"
      },
      "whyWrong": {
       "en": "4 doubles the answer.",
       "ta": "4 doubles the answer."
      }
     }
    ],
    "correctText": {
     "en": "2",
     "ta": "2"
    },
    "explanation": {
     "en": "sin(π/2) − sin(−π/2) = 2.",
     "ta": "sin(π/2) − sin(−π/2) = 2."
    },
    "fixed": true
   },
   {
    "id": "bm2-20",
    "q": {
     "en": "∫₀¹ √(x⁴(1−x)²) dx is",
     "ta": "∫₀¹ √(x⁴(1−x)²) dx is"
    },
    "options": [
     {
      "text": {
       "en": "1/12",
       "ta": "1/12"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "−7/12",
       "ta": "−7/12"
      },
      "whyWrong": {
       "en": "The integrand is not negative.",
       "ta": "The integrand is not negative."
      }
     },
     {
      "text": {
       "en": "7/12",
       "ta": "7/12"
      },
      "whyWrong": {
       "en": "7/12 adds 1/3 and 1/4.",
       "ta": "7/12 adds 1/3 and 1/4."
      }
     },
     {
      "text": {
       "en": "−1/12",
       "ta": "−1/12"
      },
      "whyWrong": {
       "en": "The sign cannot be negative.",
       "ta": "The sign cannot be negative."
      }
     }
    ],
    "correctText": {
     "en": "1/12",
     "ta": "1/12"
    },
    "explanation": {
     "en": "∫(x² − x³) = 1/3 − 1/4.",
     "ta": "∫(x² − x³) = 1/3 − 1/4."
    },
    "fixed": true
   },
   {
    "id": "bm2-21",
    "q": {
     "en": "∫₀¹f=1, ∫₀¹xf=a, ∫₀¹x²f=a²: ∫₀¹(a−x)²f dx is",
     "ta": "∫₀¹f=1, ∫₀¹xf=a, ∫₀¹x²f=a²: ∫₀¹(a−x)²f dx is"
    },
    "options": [
     {
      "text": {
       "en": "4a²",
       "ta": "4a²"
      },
      "whyWrong": {
       "en": "4a² has the middle sign wrong.",
       "ta": "4a² has the middle sign wrong."
      }
     },
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "2a²",
       "ta": "2a²"
      },
      "whyWrong": {
       "en": "2a² omits the middle term.",
       "ta": "2a² omits the middle term."
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "1 is ∫f dx.",
       "ta": "1 is ∫f dx."
      }
     }
    ],
    "correctText": {
     "en": "0",
     "ta": "0"
    },
    "explanation": {
     "en": "a² − 2a·a + a² = 0.",
     "ta": "a² − 2a·a + a² = 0."
    },
    "fixed": true
   },
   {
    "id": "bm2-22",
    "q": {
     "en": "∫₂³ f(5−x) dx − ∫₂³ f(x) dx is",
     "ta": "∫₂³ f(5−x) dx − ∫₂³ f(x) dx is"
    },
    "options": [
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "The two integrals are equal, not 1 apart.",
       "ta": "The two integrals are equal, not 1 apart."
      }
     },
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "−1",
       "ta": "−1"
      },
      "whyWrong": {
       "en": "They do not differ by −1.",
       "ta": "They do not differ by −1."
      }
     },
     {
      "text": {
       "en": "5",
       "ta": "5"
      },
      "whyWrong": {
       "en": "5 is a+b, not the value.",
       "ta": "5 is a+b, not the value."
      }
     }
    ],
    "correctText": {
     "en": "0",
     "ta": "0"
    },
    "explanation": {
     "en": "∫ₐᵇf(a+b−x) = ∫ₐᵇf(x).",
     "ta": "∫ₐᵇf(a+b−x) = ∫ₐᵇf(x)."
    },
    "fixed": true
   },
   {
    "id": "bm2-23",
    "q": {
     "en": "∫₀⁴ (√x + 1/√x) dx is",
     "ta": "∫₀⁴ (√x + 1/√x) dx is"
    },
    "options": [
     {
      "text": {
       "en": "20/3",
       "ta": "20/3"
      },
      "whyWrong": {
       "en": "20/3 adds only part of the second term.",
       "ta": "20/3 adds only part of the second term."
      }
     },
     {
      "text": {
       "en": "21/3",
       "ta": "21/3"
      },
      "whyWrong": {
       "en": "21/3 = 7 is a calculation slip.",
       "ta": "21/3 = 7 is a calculation slip."
      }
     },
     {
      "text": {
       "en": "28/3",
       "ta": "28/3"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "1/3",
       "ta": "1/3"
      },
      "whyWrong": {
       "en": "1/3 is far too small.",
       "ta": "1/3 is far too small."
      }
     }
    ],
    "correctText": {
     "en": "28/3",
     "ta": "28/3"
    },
    "explanation": {
     "en": "16/3 + 4 = 28/3.",
     "ta": "16/3 + 4 = 28/3."
    },
    "fixed": true
   },
   {
    "id": "bm2-24",
    "q": {
     "en": "∫ tan x dx (0 to π/3) is",
     "ta": "∫ tan x dx (0 to π/3) is"
    },
    "options": [
     {
      "text": {
       "en": "log 2",
       "ta": "log 2"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "0 needs equal limits or an odd function on symmetric limits.",
       "ta": "0 needs equal limits or an odd function on symmetric limits."
      }
     },
     {
      "text": {
       "en": "log √2",
       "ta": "log √2"
      },
      "whyWrong": {
       "en": "log √2 is the value up to π/4.",
       "ta": "log √2 is the value up to π/4."
      }
     },
     {
      "text": {
       "en": "2 log 2",
       "ta": "2 log 2"
      },
      "whyWrong": {
       "en": "2 log 2 = log 4, twice the value.",
       "ta": "2 log 2 = log 4, twice the value."
      }
     }
    ],
    "correctText": {
     "en": "log 2",
     "ta": "log 2"
    },
    "explanation": {
     "en": "[log sec x] = log 2.",
     "ta": "[log sec x] = log 2."
    },
    "fixed": true
   },
   {
    "id": "bm2-25",
    "q": {
     "en": "Γ(8) is",
     "ta": "Γ(8) is"
    },
    "options": [
     {
      "text": {
       "en": "5040",
       "ta": "5040"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "5400",
       "ta": "5400"
      },
      "whyWrong": {
       "en": "5400 is not a factorial.",
       "ta": "5400 is not a factorial."
      }
     },
     {
      "text": {
       "en": "4500",
       "ta": "4500"
      },
      "whyWrong": {
       "en": "4500 is not a factorial.",
       "ta": "4500 is not a factorial."
      }
     },
     {
      "text": {
       "en": "5540",
       "ta": "5540"
      },
      "whyWrong": {
       "en": "5540 is not a factorial.",
       "ta": "5540 is not a factorial."
      }
     }
    ],
    "correctText": {
     "en": "5040",
     "ta": "5040"
    },
    "explanation": {
     "en": "Γ(8) = 7! = 5040.",
     "ta": "Γ(8) = 7! = 5040."
    },
    "fixed": true
   },
   {
    "id": "bm2-26",
    "q": {
     "en": "Γ(n) is",
     "ta": "Γ(n) is"
    },
    "options": [
     {
      "text": {
       "en": "(n−1)!",
       "ta": "(n−1)!"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "n!",
       "ta": "n!"
      },
      "whyWrong": {
       "en": "n! is Γ(n+1).",
       "ta": "n! is Γ(n+1)."
      }
     },
     {
      "text": {
       "en": "nΓ(n)",
       "ta": "nΓ(n)"
      },
      "whyWrong": {
       "en": "nΓ(n) is Γ(n+1).",
       "ta": "nΓ(n) is Γ(n+1)."
      }
     },
     {
      "text": {
       "en": "(n−1)Γ(n)",
       "ta": "(n−1)Γ(n)"
      },
      "whyWrong": {
       "en": "(n−1)Γ(n−1) would be Γ(n), not this.",
       "ta": "(n−1)Γ(n−1) would be Γ(n), not this."
      }
     }
    ],
    "correctText": {
     "en": "(n−1)!",
     "ta": "(n−1)!"
    },
    "explanation": {
     "en": "Γ(n) = (n−1)!.",
     "ta": "Γ(n) = (n−1)!."
    },
    "fixed": true
   },
   {
    "id": "bm2-27",
    "q": {
     "en": "Γ(1) is",
     "ta": "Γ(1) is"
    },
    "options": [
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "Γ is never 0 here.",
       "ta": "Γ is never 0 here."
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "n",
       "ta": "n"
      },
      "whyWrong": {
       "en": "n does not apply when the argument is 1.",
       "ta": "n does not apply when the argument is 1."
      }
     },
     {
      "text": {
       "en": "n!",
       "ta": "n!"
      },
      "whyWrong": {
       "en": "n! is Γ(n+1).",
       "ta": "n! is Γ(n+1)."
      }
     }
    ],
    "correctText": {
     "en": "1",
     "ta": "1"
    },
    "explanation": {
     "en": "Γ(1) = 0! = 1.",
     "ta": "Γ(1) = 0! = 1."
    },
    "fixed": true
   },
   {
    "id": "bm2-28",
    "q": {
     "en": "Γ(n), n > 0 is",
     "ta": "Γ(n), n > 0 is"
    },
    "options": [
     {
      "text": {
       "en": "∫₀¹e^(−x)x^(n−1)dx",
       "ta": "∫₀¹e^(−x)x^(n−1)dx"
      },
      "whyWrong": {
       "en": "The limits must be 0 to ∞.",
       "ta": "The limits must be 0 to ∞."
      }
     },
     {
      "text": {
       "en": "∫₀¹e^(−x)xⁿdx",
       "ta": "∫₀¹e^(−x)xⁿdx"
      },
      "whyWrong": {
       "en": "Both limit and power are wrong.",
       "ta": "Both limit and power are wrong."
      }
     },
     {
      "text": {
       "en": "∫₀^∞eˣx^(−n)dx",
       "ta": "∫₀^∞eˣx^(−n)dx"
      },
      "whyWrong": {
       "en": "The signs of both powers are reversed.",
       "ta": "The signs of both powers are reversed."
      }
     },
     {
      "text": {
       "en": "∫₀^∞e^(−x)x^(n−1)dx",
       "ta": "∫₀^∞e^(−x)x^(n−1)dx"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "∫₀^∞e^(−x)x^(n−1)dx",
     "ta": "∫₀^∞e^(−x)x^(n−1)dx"
    },
    "explanation": {
     "en": "Definition of the gamma function.",
     "ta": "Definition of the gamma function."
    },
    "fixed": true
   }
  ]
 },
 {
  "num": 3,
  "en": "Integral Calculus – II",
  "ta": "Integral Calculus – II",
  "bookBack": [
   {
    "id": "bm3-1",
    "q": {
     "en": "Area bounded by y = x(4−x), x-axis, 0 to 4",
     "ta": "Area bounded by y = x(4−x), x-axis, 0 to 4"
    },
    "options": [
     {
      "text": {
       "en": "30/3",
       "ta": "30/3"
      },
      "whyWrong": {
       "en": "30/3 = 10, but 32 − 64/3 = 10.67",
       "ta": "30/3 = 10, but 32 − 64/3 = 10.67"
      }
     },
     {
      "text": {
       "en": "31/2",
       "ta": "31/2"
      },
      "whyWrong": {
       "en": "31/2 = 15.5 > 32/3",
       "ta": "31/2 = 15.5 > 32/3"
      }
     },
     {
      "text": {
       "en": "32/3",
       "ta": "32/3"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "15/2",
       "ta": "15/2"
      },
      "whyWrong": {
       "en": "15/2 = 7.5 < 32/3",
       "ta": "15/2 = 7.5 < 32/3"
      }
     }
    ],
    "correctText": {
     "en": "32/3",
     "ta": "32/3"
    },
    "explanation": {
     "en": "∫₀⁴(4x−x²) = 32 − 64/3 = 32/3.",
     "ta": "∫₀⁴(4x−x²) = 32 − 64/3 = 32/3."
    },
    "fixed": true
   },
   {
    "id": "bm3-2",
    "q": {
     "en": "Area under y = e^(−2x), 0 ≤ x ≤ ∞",
     "ta": "Area under y = e^(−2x), 0 ≤ x ≤ ∞"
    },
    "options": [
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "1 = ∫₀^∞e^(−x)dx",
       "ta": "1 = ∫₀^∞e^(−x)dx"
      }
     },
     {
      "text": {
       "en": "1/2",
       "ta": "1/2"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "5",
       "ta": "5"
      },
      "whyWrong": {
       "en": "5 does not come from this integral",
       "ta": "5 does not come from this integral"
      }
     },
     {
      "text": {
       "en": "2",
       "ta": "2"
      },
      "whyWrong": {
       "en": "2 = ∫₀^∞e^(−x/2)dx",
       "ta": "2 = ∫₀^∞e^(−x/2)dx"
      }
     }
    ],
    "correctText": {
     "en": "1/2",
     "ta": "1/2"
    },
    "explanation": {
     "en": "[−e^(−2x)/2] = 1/2.",
     "ta": "[−e^(−2x)/2] = 1/2."
    },
    "fixed": true
   },
   {
    "id": "bm3-3",
    "q": {
     "en": "Area under y = 1/x from 1 to 2",
     "ta": "Area under y = 1/x from 1 to 2"
    },
    "options": [
     {
      "text": {
       "en": "log 2",
       "ta": "log 2"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "log 5",
       "ta": "log 5"
      },
      "whyWrong": {
       "en": "log 5 = area from 1 to 5",
       "ta": "log 5 = area from 1 to 5"
      }
     },
     {
      "text": {
       "en": "log 3",
       "ta": "log 3"
      },
      "whyWrong": {
       "en": "log 3 = area from 1 to 3",
       "ta": "log 3 = area from 1 to 3"
      }
     },
     {
      "text": {
       "en": "log 4",
       "ta": "log 4"
      },
      "whyWrong": {
       "en": "log 4 = area from 1 to 4",
       "ta": "log 4 = area from 1 to 4"
      }
     }
    ],
    "correctText": {
     "en": "log 2",
     "ta": "log 2"
    },
    "explanation": {
     "en": "log 2 − log 1 = log 2.",
     "ta": "log 2 − log 1 = log 2."
    },
    "fixed": true
   },
   {
    "id": "bm3-4",
    "q": {
     "en": "If MR = e^(−x/10), revenue is",
     "ta": "If MR = e^(−x/10), revenue is"
    },
    "options": [
     {
      "text": {
       "en": "−10e^(−x/10)",
       "ta": "−10e^(−x/10)"
      },
      "whyWrong": {
       "en": "R(0) = −10 ≠ 0",
       "ta": "R(0) = −10 ≠ 0"
      }
     },
     {
      "text": {
       "en": "1 − e^(−x/10)",
       "ta": "1 − e^(−x/10)"
      },
      "whyWrong": {
       "en": "R′ = e^(−x/10)/10 ≠ MR",
       "ta": "R′ = e^(−x/10)/10 ≠ MR"
      }
     },
     {
      "text": {
       "en": "10(1 − e^(−x/10))",
       "ta": "10(1 − e^(−x/10))"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "e^(−x/10) + 10",
       "ta": "e^(−x/10) + 10"
      },
      "whyWrong": {
       "en": "R′ = −e^(−x/10)/10 ≠ MR",
       "ta": "R′ = −e^(−x/10)/10 ≠ MR"
      }
     }
    ],
    "correctText": {
     "en": "10(1 − e^(−x/10))",
     "ta": "10(1 − e^(−x/10))"
    },
    "explanation": {
     "en": "R = ∫MR dx, R(0) = 0.",
     "ta": "R = ∫MR dx, R(0) = 0."
    },
    "fixed": true
   },
   {
    "id": "bm3-5",
    "q": {
     "en": "Profit function from MR and MC is",
     "ta": "Profit function from MR and MC is"
    },
    "options": [
     {
      "text": {
       "en": "∫(MR−MC)dx + k",
       "ta": "∫(MR−MC)dx + k"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "∫(MR+MC)dx + k",
       "ta": "∫(MR+MC)dx + k"
      },
      "whyWrong": {
       "en": "MC must be subtracted",
       "ta": "MC must be subtracted"
      }
     },
     {
      "text": {
       "en": "∫(MR)(MC)dx + k",
       "ta": "∫(MR)(MC)dx + k"
      },
      "whyWrong": {
       "en": "Marginals are not multiplied",
       "ta": "Marginals are not multiplied"
      }
     },
     {
      "text": {
       "en": "∫(R−C)dx + k",
       "ta": "∫(R−C)dx + k"
      },
      "whyWrong": {
       "en": "R and C are totals, not marginals",
       "ta": "R and C are totals, not marginals"
      }
     }
    ],
    "correctText": {
     "en": "∫(MR−MC)dx + k",
     "ta": "∫(MR−MC)dx + k"
    },
    "explanation": {
     "en": "P′ = MR − MC.",
     "ta": "P′ = MR − MC."
    },
    "fixed": true
   },
   {
    "id": "bm3-6",
    "q": {
     "en": "D = 16 − x², S = 2x² + 4: equilibrium x",
     "ta": "D = 16 − x², S = 2x² + 4: equilibrium x"
    },
    "options": [
     {
      "text": {
       "en": "2",
       "ta": "2"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "3",
       "ta": "3"
      },
      "whyWrong": {
       "en": "x = 3: D = 7, S = 22",
       "ta": "x = 3: D = 7, S = 22"
      }
     },
     {
      "text": {
       "en": "4",
       "ta": "4"
      },
      "whyWrong": {
       "en": "x = 4: D = 0, S = 36",
       "ta": "x = 4: D = 0, S = 36"
      }
     },
     {
      "text": {
       "en": "5",
       "ta": "5"
      },
      "whyWrong": {
       "en": "x = 5: D = −9, S = 54",
       "ta": "x = 5: D = −9, S = 54"
      }
     }
    ],
    "correctText": {
     "en": "2",
     "ta": "2"
    },
    "explanation": {
     "en": "3x² = 12, x = 2.",
     "ta": "3x² = 12, x = 2."
    },
    "fixed": true
   },
   {
    "id": "bm3-7",
    "q": {
     "en": "MR = 30 − 6x, MC = −24 + 3x: profit function",
     "ta": "MR = 30 − 6x, MC = −24 + 3x: profit function"
    },
    "options": [
     {
      "text": {
       "en": "9x² + 54x",
       "ta": "9x² + 54x"
      },
      "whyWrong": {
       "en": "P′ = 18x + 54 ≠ 54 − 9x",
       "ta": "P′ = 18x + 54 ≠ 54 − 9x"
      }
     },
     {
      "text": {
       "en": "9x² − 54x",
       "ta": "9x² − 54x"
      },
      "whyWrong": {
       "en": "P′ = 18x − 54 ≠ 54 − 9x",
       "ta": "P′ = 18x − 54 ≠ 54 − 9x"
      }
     },
     {
      "text": {
       "en": "54x − 9x²/2",
       "ta": "54x − 9x²/2"
      },
      "whyWrong": {
       "en": "The constant k is missing",
       "ta": "The constant k is missing"
      }
     },
     {
      "text": {
       "en": "54x − 9x²/2 + k",
       "ta": "54x − 9x²/2 + k"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "54x − 9x²/2 + k",
     "ta": "54x − 9x²/2 + k"
    },
    "explanation": {
     "en": "∫(54 − 9x)dx = 54x − 9x²/2 + k.",
     "ta": "∫(54 − 9x)dx = 54x − 9x²/2 + k."
    },
    "fixed": true
   },
   {
    "id": "bm3-8",
    "q": {
     "en": "D = 20 − 5x, S = 4x + 8: equilibrium demand",
     "ta": "D = 20 − 5x, S = 4x + 8: equilibrium demand"
    },
    "options": [
     {
      "text": {
       "en": "40",
       "ta": "40"
      },
      "whyWrong": {
       "en": "D = 40 gives x = −4",
       "ta": "D = 40 gives x = −4"
      }
     },
     {
      "text": {
       "en": "41/2",
       "ta": "41/2"
      },
      "whyWrong": {
       "en": "D = 41/2 gives x < 0",
       "ta": "D = 41/2 gives x < 0"
      }
     },
     {
      "text": {
       "en": "40/3",
       "ta": "40/3"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "41/5",
       "ta": "41/5"
      },
      "whyWrong": {
       "en": "D = 41/5 ≠ S at equilibrium",
       "ta": "D = 41/5 ≠ S at equilibrium"
      }
     }
    ],
    "correctText": {
     "en": "40/3",
     "ta": "40/3"
    },
    "explanation": {
     "en": "x = 4/3, D = 40/3.",
     "ta": "x = 4/3, D = 40/3."
    },
    "fixed": true
   },
   {
    "id": "bm3-9",
    "q": {
     "en": "MR = 35 + 7x − 3x²: AR is",
     "ta": "MR = 35 + 7x − 3x²: AR is"
    },
    "options": [
     {
      "text": {
       "en": "35x + 7x²/2 − x³",
       "ta": "35x + 7x²/2 − x³"
      },
      "whyWrong": {
       "en": "This is total revenue R",
       "ta": "This is total revenue R"
      }
     },
     {
      "text": {
       "en": "35 + 7x/2 − x²",
       "ta": "35 + 7x/2 − x²"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "35 + 7x/2 + x²",
       "ta": "35 + 7x/2 + x²"
      },
      "whyWrong": {
       "en": "Sign of x² is wrong",
       "ta": "Sign of x² is wrong"
      }
     },
     {
      "text": {
       "en": "35 + 7x + x²",
       "ta": "35 + 7x + x²"
      },
      "whyWrong": {
       "en": "7x was not integrated and the sign is wrong",
       "ta": "7x was not integrated and the sign is wrong"
      }
     }
    ],
    "correctText": {
     "en": "35 + 7x/2 − x²",
     "ta": "35 + 7x/2 − x²"
    },
    "explanation": {
     "en": "AR = R/x.",
     "ta": "AR = R/x."
    },
    "fixed": true
   },
   {
    "id": "bm3-10",
    "q": {
     "en": "Profit is maximum when",
     "ta": "Profit is maximum when"
    },
    "options": [
     {
      "text": {
       "en": "MC − MR = 0",
       "ta": "MC − MR = 0"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "MC = 0",
       "ta": "MC = 0"
      },
      "whyWrong": {
       "en": "MC = 0 ignores revenue",
       "ta": "MC = 0 ignores revenue"
      }
     },
     {
      "text": {
       "en": "MR = 0",
       "ta": "MR = 0"
      },
      "whyWrong": {
       "en": "MR = 0 maximises revenue, not profit",
       "ta": "MR = 0 maximises revenue, not profit"
      }
     },
     {
      "text": {
       "en": "MC + MR = 0",
       "ta": "MC + MR = 0"
      },
      "whyWrong": {
       "en": "The marginals must be equal, not opposite",
       "ta": "The marginals must be equal, not opposite"
      }
     }
    ],
    "correctText": {
     "en": "MC − MR = 0",
     "ta": "MC − MR = 0"
    },
    "explanation": {
     "en": "P′ = MR − MC = 0.",
     "ta": "P′ = MR − MC = 0."
    },
    "fixed": true
   },
   {
    "id": "bm3-11",
    "q": {
     "en": "Unit elasticity of demand means",
     "ta": "Unit elasticity of demand means"
    },
    "options": [
     {
      "text": {
       "en": "Revenue is constant",
       "ta": "Revenue is constant"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Cost function is constant",
       "ta": "Cost function is constant"
      },
      "whyWrong": {
       "en": "Elasticity says nothing about cost",
       "ta": "Elasticity says nothing about cost"
      }
     },
     {
      "text": {
       "en": "Profit is constant",
       "ta": "Profit is constant"
      },
      "whyWrong": {
       "en": "Profit also depends on cost",
       "ta": "Profit also depends on cost"
      }
     },
     {
      "text": {
       "en": "None of these",
       "ta": "None of these"
      },
      "whyWrong": {
       "en": "A correct option is listed",
       "ta": "A correct option is listed"
      }
     }
    ],
    "correctText": {
     "en": "Revenue is constant",
     "ta": "Revenue is constant"
    },
    "explanation": {
     "en": "η = 1 gives MR = 0.",
     "ta": "η = 1 gives MR = 0."
    },
    "fixed": true
   },
   {
    "id": "bm3-12",
    "q": {
     "en": "Demand function for MR = 100 − 9x²",
     "ta": "Demand function for MR = 100 − 9x²"
    },
    "options": [
     {
      "text": {
       "en": "100 − 3x²",
       "ta": "100 − 3x²"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "100x − 3x²",
       "ta": "100x − 3x²"
      },
      "whyWrong": {
       "en": "100x − 3x² is neither R nor p",
       "ta": "100x − 3x² is neither R nor p"
      }
     },
     {
      "text": {
       "en": "100x − 9x²",
       "ta": "100x − 9x²"
      },
      "whyWrong": {
       "en": "It was not integrated correctly",
       "ta": "It was not integrated correctly"
      }
     },
     {
      "text": {
       "en": "100 + 9x²",
       "ta": "100 + 9x²"
      },
      "whyWrong": {
       "en": "Sign and coefficient are wrong",
       "ta": "Sign and coefficient are wrong"
      }
     }
    ],
    "correctText": {
     "en": "100 − 3x²",
     "ta": "100 − 3x²"
    },
    "explanation": {
     "en": "p = R/x = 100 − 3x².",
     "ta": "p = R/x = 100 − 3x²."
    },
    "fixed": true
   },
   {
    "id": "bm3-13",
    "q": {
     "en": "pd = 28 − x², x₀ = 5, p₀ = 3: consumer’s surplus",
     "ta": "pd = 28 − x², x₀ = 5, p₀ = 3: consumer’s surplus"
    },
    "options": [
     {
      "text": {
       "en": "250",
       "ta": "250"
      },
      "whyWrong": {
       "en": "250 misses the division by 3",
       "ta": "250 misses the division by 3"
      }
     },
     {
      "text": {
       "en": "250/3",
       "ta": "250/3"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "251/2",
       "ta": "251/2"
      },
      "whyWrong": {
       "en": "251/2 is a wrong value",
       "ta": "251/2 is a wrong value"
      }
     },
     {
      "text": {
       "en": "251/3",
       "ta": "251/3"
      },
      "whyWrong": {
       "en": "251/3 is off by 1/3",
       "ta": "251/3 is off by 1/3"
      }
     }
    ],
    "correctText": {
     "en": "250/3",
     "ta": "250/3"
    },
    "explanation": {
     "en": "∫₀⁵(28−x²) − 15 = 250/3.",
     "ta": "∫₀⁵(28−x²) − 15 = 250/3."
    },
    "fixed": true
   },
   {
    "id": "bm3-14",
    "q": {
     "en": "ps = 2x² + 4, x₀ = 2, p₀ = 12: producer’s surplus",
     "ta": "ps = 2x² + 4, x₀ = 2, p₀ = 12: producer’s surplus"
    },
    "options": [
     {
      "text": {
       "en": "31/5",
       "ta": "31/5"
      },
      "whyWrong": {
       "en": "31/5 ≠ 24 − 40/3",
       "ta": "31/5 ≠ 24 − 40/3"
      }
     },
     {
      "text": {
       "en": "31/2",
       "ta": "31/2"
      },
      "whyWrong": {
       "en": "31/2 ≠ 24 − 40/3",
       "ta": "31/2 ≠ 24 − 40/3"
      }
     },
     {
      "text": {
       "en": "32/3",
       "ta": "32/3"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "30/7",
       "ta": "30/7"
      },
      "whyWrong": {
       "en": "30/7 ≠ 24 − 40/3",
       "ta": "30/7 ≠ 24 − 40/3"
      }
     }
    ],
    "correctText": {
     "en": "32/3",
     "ta": "32/3"
    },
    "explanation": {
     "en": "24 − 40/3 = 32/3.",
     "ta": "24 − 40/3 = 32/3."
    },
    "fixed": true
   },
   {
    "id": "bm3-15",
    "q": {
     "en": "Area bounded by y = x, y = 1, y = 2 and y-axis",
     "ta": "Area bounded by y = x, y = 1, y = 2 and y-axis"
    },
    "options": [
     {
      "text": {
       "en": "1/2",
       "ta": "1/2"
      },
      "whyWrong": {
       "en": "1/2 = area from 0 to 1",
       "ta": "1/2 = area from 0 to 1"
      }
     },
     {
      "text": {
       "en": "5/2",
       "ta": "5/2"
      },
      "whyWrong": {
       "en": "5/2 = area from 2 to 3",
       "ta": "5/2 = area from 2 to 3"
      }
     },
     {
      "text": {
       "en": "3/2",
       "ta": "3/2"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "1 is only the width times 1",
       "ta": "1 is only the width times 1"
      }
     }
    ],
    "correctText": {
     "en": "3/2",
     "ta": "3/2"
    },
    "explanation": {
     "en": "∫₁² y dy = 3/2.",
     "ta": "∫₁² y dy = 3/2."
    },
    "fixed": true
   },
   {
    "id": "bm3-16",
    "q": {
     "en": "P = 3 + x, x₀ = 3: producer’s surplus",
     "ta": "P = 3 + x, x₀ = 3: producer’s surplus"
    },
    "options": [
     {
      "text": {
       "en": "5/2",
       "ta": "5/2"
      },
      "whyWrong": {
       "en": "5/2 ≠ 18 − 27/2",
       "ta": "5/2 ≠ 18 − 27/2"
      }
     },
     {
      "text": {
       "en": "9/2",
       "ta": "9/2"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "3/2",
       "ta": "3/2"
      },
      "whyWrong": {
       "en": "3/2 ≠ 18 − 27/2",
       "ta": "3/2 ≠ 18 − 27/2"
      }
     },
     {
      "text": {
       "en": "7/2",
       "ta": "7/2"
      },
      "whyWrong": {
       "en": "7/2 ≠ 18 − 27/2",
       "ta": "7/2 ≠ 18 − 27/2"
      }
     }
    ],
    "correctText": {
     "en": "9/2",
     "ta": "9/2"
    },
    "explanation": {
     "en": "18 − 27/2 = 9/2.",
     "ta": "18 − 27/2 = 9/2."
    },
    "fixed": true
   },
   {
    "id": "bm3-17",
    "q": {
     "en": "MC = 100√x, TC = 0 at x = 0: AC is",
     "ta": "MC = 100√x, TC = 0 at x = 0: AC is"
    },
    "options": [
     {
      "text": {
       "en": "(200/3)x^(1/2)",
       "ta": "(200/3)x^(1/2)"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "(200/3)x^(3/2)",
       "ta": "(200/3)x^(3/2)"
      },
      "whyWrong": {
       "en": "This is TC, not AC",
       "ta": "This is TC, not AC"
      }
     },
     {
      "text": {
       "en": "200/(3x^(3/2))",
       "ta": "200/(3x^(3/2))"
      },
      "whyWrong": {
       "en": "Power of x is wrong",
       "ta": "Power of x is wrong"
      }
     },
     {
      "text": {
       "en": "200/(3x^(1/2))",
       "ta": "200/(3x^(1/2))"
      },
      "whyWrong": {
       "en": "x must be in the numerator",
       "ta": "x must be in the numerator"
      }
     }
    ],
    "correctText": {
     "en": "(200/3)x^(1/2)",
     "ta": "(200/3)x^(1/2)"
    },
    "explanation": {
     "en": "AC = TC/x.",
     "ta": "AC = TC/x."
    },
    "fixed": true
   },
   {
    "id": "bm3-18",
    "q": {
     "en": "P = (x−5)², S = x² + x + 3: equilibrium quantity",
     "ta": "P = (x−5)², S = x² + x + 3: equilibrium quantity"
    },
    "options": [
     {
      "text": {
       "en": "5",
       "ta": "5"
      },
      "whyWrong": {
       "en": "x = 5: P = 0, S = 33",
       "ta": "x = 5: P = 0, S = 33"
      }
     },
     {
      "text": {
       "en": "2",
       "ta": "2"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "3",
       "ta": "3"
      },
      "whyWrong": {
       "en": "x = 3: P = 4, S = 15",
       "ta": "x = 3: P = 4, S = 15"
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "x = 1: P = 16, S = 5",
       "ta": "x = 1: P = 16, S = 5"
      }
     }
    ],
    "correctText": {
     "en": "2",
     "ta": "2"
    },
    "explanation": {
     "en": "−11x + 22 = 0, x = 2.",
     "ta": "−11x + 22 = 0, x = 2."
    },
    "fixed": true
   },
   {
    "id": "bm3-19",
    "q": {
     "en": "D = 25 − 2x, S = (10+x)/4: equilibrium price",
     "ta": "D = 25 − 2x, S = (10+x)/4: equilibrium price"
    },
    "options": [
     {
      "text": {
       "en": "5",
       "ta": "5"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "2",
       "ta": "2"
      },
      "whyWrong": {
       "en": "p = 2 needs D and S at different x",
       "ta": "p = 2 needs D and S at different x"
      }
     },
     {
      "text": {
       "en": "3",
       "ta": "3"
      },
      "whyWrong": {
       "en": "p = 3: D gives x = 11, S gives x = 2",
       "ta": "p = 3: D gives x = 11, S gives x = 2"
      }
     },
     {
      "text": {
       "en": "10",
       "ta": "10"
      },
      "whyWrong": {
       "en": "10 is the quantity, not price",
       "ta": "10 is the quantity, not price"
      }
     }
    ],
    "correctText": {
     "en": "5",
     "ta": "5"
    },
    "explanation": {
     "en": "x = 10, p = 5.",
     "ta": "x = 10, p = 5."
    },
    "fixed": true
   },
   {
    "id": "bm3-20",
    "q": {
     "en": "MR − MC = 36x − 3x² − 81: profit is maximum at x =",
     "ta": "MR − MC = 36x − 3x² − 81: profit is maximum at x ="
    },
    "options": [
     {
      "text": {
       "en": "3",
       "ta": "3"
      },
      "whyWrong": {
       "en": "x = 3 gives minimum profit",
       "ta": "x = 3 gives minimum profit"
      }
     },
     {
      "text": {
       "en": "6",
       "ta": "6"
      },
      "whyWrong": {
       "en": "At x = 6, MR − MC = 27 ≠ 0",
       "ta": "At x = 6, MR − MC = 27 ≠ 0"
      }
     },
     {
      "text": {
       "en": "9",
       "ta": "9"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "5",
       "ta": "5"
      },
      "whyWrong": {
       "en": "At x = 5, MR − MC = 24 ≠ 0",
       "ta": "At x = 5, MR − MC = 24 ≠ 0"
      }
     }
    ],
    "correctText": {
     "en": "9",
     "ta": "9"
    },
    "explanation": {
     "en": "Roots 3 and 9, P″ < 0 at x = 9.",
     "ta": "Roots 3 and 9, P″ < 0 at x = 9."
    },
    "fixed": true
   },
   {
    "id": "bm3-21",
    "q": {
     "en": "If MR is constant, the demand function is",
     "ta": "If MR is constant, the demand function is"
    },
    "options": [
     {
      "text": {
       "en": "MR",
       "ta": "MR"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "MC",
       "ta": "MC"
      },
      "whyWrong": {
       "en": "MC is the marginal cost",
       "ta": "MC is the marginal cost"
      }
     },
     {
      "text": {
       "en": "C(x)",
       "ta": "C(x)"
      },
      "whyWrong": {
       "en": "C(x) is total cost",
       "ta": "C(x) is total cost"
      }
     },
     {
      "text": {
       "en": "AC",
       "ta": "AC"
      },
      "whyWrong": {
       "en": "AC is average cost",
       "ta": "AC is average cost"
      }
     }
    ],
    "correctText": {
     "en": "MR",
     "ta": "MR"
    },
    "explanation": {
     "en": "R = kx, so p = k = MR.",
     "ta": "R = kx, so p = k = MR."
    },
    "fixed": true
   },
   {
    "id": "bm3-22",
    "q": {
     "en": "If ∫dp/p = k∫dx/x, then k =",
     "ta": "If ∫dp/p = k∫dx/x, then k ="
    },
    "options": [
     {
      "text": {
       "en": "ηd",
       "ta": "ηd"
      },
      "whyWrong": {
       "en": "ηd is inverted",
       "ta": "ηd is inverted"
      }
     },
     {
      "text": {
       "en": "−ηd",
       "ta": "−ηd"
      },
      "whyWrong": {
       "en": "It must be −1/ηd, not −ηd",
       "ta": "It must be −1/ηd, not −ηd"
      }
     },
     {
      "text": {
       "en": "−1/ηd",
       "ta": "−1/ηd"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "1/ηd",
       "ta": "1/ηd"
      },
      "whyWrong": {
       "en": "The negative sign is missing",
       "ta": "The negative sign is missing"
      }
     }
    ],
    "correctText": {
     "en": "−1/ηd",
     "ta": "−1/ηd"
    },
    "explanation": {
     "en": "ηd = −(p/x)(dx/dp).",
     "ta": "ηd = −(p/x)(dx/dp)."
    },
    "fixed": true
   },
   {
    "id": "bm3-23",
    "q": {
     "en": "Area under y = eˣ from 0 to 1",
     "ta": "Area under y = eˣ from 0 to 1"
    },
    "options": [
     {
      "text": {
       "en": "e − 1",
       "ta": "e − 1"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "e + 1",
       "ta": "e + 1"
      },
      "whyWrong": {
       "en": "e⁰ must be subtracted",
       "ta": "e⁰ must be subtracted"
      }
     },
     {
      "text": {
       "en": "1 − 1/e",
       "ta": "1 − 1/e"
      },
      "whyWrong": {
       "en": "1 − 1/e is the area under e^(−x)",
       "ta": "1 − 1/e is the area under e^(−x)"
      }
     },
     {
      "text": {
       "en": "1 + 1/e",
       "ta": "1 + 1/e"
      },
      "whyWrong": {
       "en": "Not the value of this integral",
       "ta": "Not the value of this integral"
      }
     }
    ],
    "correctText": {
     "en": "e − 1",
     "ta": "e − 1"
    },
    "explanation": {
     "en": "e¹ − e⁰ = e − 1.",
     "ta": "e¹ − e⁰ = e − 1."
    },
    "fixed": true
   },
   {
    "id": "bm3-24",
    "q": {
     "en": "Area of y² = 4x bounded by its latus rectum",
     "ta": "Area of y² = 4x bounded by its latus rectum"
    },
    "options": [
     {
      "text": {
       "en": "16/3",
       "ta": "16/3"
      },
      "whyWrong": {
       "en": "16/3 doubles the area",
       "ta": "16/3 doubles the area"
      }
     },
     {
      "text": {
       "en": "8/3",
       "ta": "8/3"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "72/3",
       "ta": "72/3"
      },
      "whyWrong": {
       "en": "72/3 = 24 is far too large",
       "ta": "72/3 = 24 is far too large"
      }
     },
     {
      "text": {
       "en": "1/3",
       "ta": "1/3"
      },
      "whyWrong": {
       "en": "1/3 is far too small",
       "ta": "1/3 is far too small"
      }
     }
    ],
    "correctText": {
     "en": "8/3",
     "ta": "8/3"
    },
    "explanation": {
     "en": "2∫₀¹2√x dx = 8/3.",
     "ta": "2∫₀¹2√x dx = 8/3."
    },
    "fixed": true
   },
   {
    "id": "bm3-25",
    "q": {
     "en": "Area under y = |x| from 0 to 2",
     "ta": "Area under y = |x| from 0 to 2"
    },
    "options": [
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "1 = area from 0 to √2",
       "ta": "1 = area from 0 to √2"
      }
     },
     {
      "text": {
       "en": "3",
       "ta": "3"
      },
      "whyWrong": {
       "en": "3 ≠ x²/2 at 2",
       "ta": "3 ≠ x²/2 at 2"
      }
     },
     {
      "text": {
       "en": "2",
       "ta": "2"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "4",
       "ta": "4"
      },
      "whyWrong": {
       "en": "4 forgets to halve",
       "ta": "4 forgets to halve"
      }
     }
    ],
    "correctText": {
     "en": "2",
     "ta": "2"
    },
    "explanation": {
     "en": "∫₀²x dx = 2.",
     "ta": "∫₀²x dx = 2."
    },
    "fixed": true
   }
  ]
 },
 {
  "num": 4,
  "en": "Differential Equations",
  "ta": "Differential Equations",
  "bookBack": [
   {
    "id": "bm4-1",
    "q": {
     "en": "Degree of y⁗ − (y″)⁴ + y′ = 3",
     "ta": "Degree of y⁗ − (y″)⁴ + y′ = 3"
    },
    "options": [
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "2",
       "ta": "2"
      },
      "whyWrong": {
       "en": "Degree is not taken from y′ or y″",
       "ta": "Degree is not taken from y′ or y″"
      }
     },
     {
      "text": {
       "en": "3",
       "ta": "3"
      },
      "whyWrong": {
       "en": "3 is not the power of y⁗",
       "ta": "3 is not the power of y⁗"
      }
     },
     {
      "text": {
       "en": "4",
       "ta": "4"
      },
      "whyWrong": {
       "en": "4 is the power of y″, also the order",
       "ta": "4 is the power of y″, also the order"
      }
     }
    ],
    "correctText": {
     "en": "1",
     "ta": "1"
    },
    "explanation": {
     "en": "The highest derivative y⁗ has power 1.",
     "ta": "The highest derivative y⁗ has power 1."
    },
    "fixed": true
   },
   {
    "id": "bm4-2",
    "q": {
     "en": "Order and degree of √(y″) = √(y′ + 5)",
     "ta": "Order and degree of √(y″) = √(y′ + 5)"
    },
    "options": [
     {
      "text": {
       "en": "2, 3",
       "ta": "2, 3"
      },
      "whyWrong": {
       "en": "Degree is 1, not 3",
       "ta": "Degree is 1, not 3"
      }
     },
     {
      "text": {
       "en": "3, 2",
       "ta": "3, 2"
      },
      "whyWrong": {
       "en": "Highest derivative is y″, not y‴",
       "ta": "Highest derivative is y″, not y‴"
      }
     },
     {
      "text": {
       "en": "2, 1",
       "ta": "2, 1"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "2, 2",
       "ta": "2, 2"
      },
      "whyWrong": {
       "en": "Squaring leaves y″ with power 1",
       "ta": "Squaring leaves y″ with power 1"
      }
     }
    ],
    "correctText": {
     "en": "2, 1",
     "ta": "2, 1"
    },
    "explanation": {
     "en": "Squaring: y″ = y′ + 5.",
     "ta": "Squaring: y″ = y′ + 5."
    },
    "fixed": true
   },
   {
    "id": "bm4-3",
    "q": {
     "en": "Order and degree of (y″)^(3/2) − √(y′) − 4 = 0",
     "ta": "Order and degree of (y″)^(3/2) − √(y′) − 4 = 0"
    },
    "options": [
     {
      "text": {
       "en": "2, 6",
       "ta": "2, 6"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "3, 6",
       "ta": "3, 6"
      },
      "whyWrong": {
       "en": "Order is 2, not 3",
       "ta": "Order is 2, not 3"
      }
     },
     {
      "text": {
       "en": "1, 4",
       "ta": "1, 4"
      },
      "whyWrong": {
       "en": "Highest derivative is second order",
       "ta": "Highest derivative is second order"
      }
     },
     {
      "text": {
       "en": "2, 4",
       "ta": "2, 4"
      },
      "whyWrong": {
       "en": "Degree is 6, not 4",
       "ta": "Degree is 6, not 4"
      }
     }
    ],
    "correctText": {
     "en": "2, 6",
     "ta": "2, 6"
    },
    "explanation": {
     "en": "Removing radicals gives (y″)⁶.",
     "ta": "Removing radicals gives (y″)⁶."
    },
    "fixed": true
   },
   {
    "id": "bm4-4",
    "q": {
     "en": "(dx/dy)³ + 2y^(1/2) = x is",
     "ta": "(dx/dy)³ + 2y^(1/2) = x is"
    },
    "options": [
     {
      "text": {
       "en": "Order 2, degree 1",
       "ta": "Order 2, degree 1"
      },
      "whyWrong": {
       "en": "There is no second derivative",
       "ta": "There is no second derivative"
      }
     },
     {
      "text": {
       "en": "Order 1, degree 3",
       "ta": "Order 1, degree 3"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Order 1, degree 6",
       "ta": "Order 1, degree 6"
      },
      "whyWrong": {
       "en": "The root is on y, not on the derivative",
       "ta": "The root is on y, not on the derivative"
      }
     },
     {
      "text": {
       "en": "Order 1, degree 2",
       "ta": "Order 1, degree 2"
      },
      "whyWrong": {
       "en": "The derivative has power 3",
       "ta": "The derivative has power 3"
      }
     }
    ],
    "correctText": {
     "en": "Order 1, degree 3",
     "ta": "Order 1, degree 3"
    },
    "explanation": {
     "en": "First derivative with power 3.",
     "ta": "First derivative with power 3."
    },
    "fixed": true
   },
   {
    "id": "bm4-5",
    "q": {
     "en": "Eliminating a, b from y = aeˣ + be⁻ˣ",
     "ta": "Eliminating a, b from y = aeˣ + be⁻ˣ"
    },
    "options": [
     {
      "text": {
       "en": "y″ − y = 0",
       "ta": "y″ − y = 0"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "y″ − y′ = 0",
       "ta": "y″ − y′ = 0"
      },
      "whyWrong": {
       "en": "This comes from y = a + beˣ",
       "ta": "This comes from y = a + beˣ"
      }
     },
     {
      "text": {
       "en": "y″ = 0",
       "ta": "y″ = 0"
      },
      "whyWrong": {
       "en": "This comes from y = ax + b",
       "ta": "This comes from y = ax + b"
      }
     },
     {
      "text": {
       "en": "y″ − x = 0",
       "ta": "y″ − x = 0"
      },
      "whyWrong": {
       "en": "y″ equals y, not x",
       "ta": "y″ equals y, not x"
      }
     }
    ],
    "correctText": {
     "en": "y″ − y = 0",
     "ta": "y″ − y = 0"
    },
    "explanation": {
     "en": "y″ = aeˣ + be⁻ˣ = y.",
     "ta": "y″ = aeˣ + be⁻ˣ = y."
    },
    "fixed": true
   },
   {
    "id": "bm4-6",
    "q": {
     "en": "Differential equation of y = cx + c − c³",
     "ta": "Differential equation of y = cx + c − c³"
    },
    "options": [
     {
      "text": {
       "en": "y = xy′ + y′ − (y′)³",
       "ta": "y = xy′ + y′ − (y′)³"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "y + (y′)³ = xy′ − y′",
       "ta": "y + (y′)³ = xy′ − y′"
      },
      "whyWrong": {
       "en": "The sign of y′ is wrong",
       "ta": "The sign of y′ is wrong"
      }
     },
     {
      "text": {
       "en": "y′ + y = (y′)³ − xy′",
       "ta": "y′ + y = (y′)³ − xy′"
      },
      "whyWrong": {
       "en": "The signs do not match c = y′",
       "ta": "The signs do not match c = y′"
      }
     },
     {
      "text": {
       "en": "y‴ = 0",
       "ta": "y‴ = 0"
      },
      "whyWrong": {
       "en": "Only one constant, so order is 1",
       "ta": "Only one constant, so order is 1"
      }
     }
    ],
    "correctText": {
     "en": "y = xy′ + y′ − (y′)³",
     "ta": "y = xy′ + y′ − (y′)³"
    },
    "explanation": {
     "en": "c = y′.",
     "ta": "c = y′."
    },
    "fixed": true
   },
   {
    "id": "bm4-7",
    "q": {
     "en": "Integrating factor of dx/dy + Px = Q",
     "ta": "Integrating factor of dx/dy + Px = Q"
    },
    "options": [
     {
      "text": {
       "en": "e^(∫P dx)",
       "ta": "e^(∫P dx)"
      },
      "whyWrong": {
       "en": "This is for dy/dx + Py = Q",
       "ta": "This is for dy/dx + Py = Q"
      }
     },
     {
      "text": {
       "en": "∫P dx",
       "ta": "∫P dx"
      },
      "whyWrong": {
       "en": "The exponential is missing",
       "ta": "The exponential is missing"
      }
     },
     {
      "text": {
       "en": "∫P dy",
       "ta": "∫P dy"
      },
      "whyWrong": {
       "en": "It must be the exponent of e",
       "ta": "It must be the exponent of e"
      }
     },
     {
      "text": {
       "en": "e^(∫P dy)",
       "ta": "e^(∫P dy)"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "e^(∫P dy)",
     "ta": "e^(∫P dy)"
    },
    "explanation": {
     "en": "Here y is the independent variable.",
     "ta": "Here y is the independent variable."
    },
    "fixed": true
   },
   {
    "id": "bm4-8",
    "q": {
     "en": "C.F. of (D² + 4)y = e²ˣ",
     "ta": "C.F. of (D² + 4)y = e²ˣ"
    },
    "options": [
     {
      "text": {
       "en": "(Ax+B)e²ˣ",
       "ta": "(Ax+B)e²ˣ"
      },
      "whyWrong": {
       "en": "For roots 2, 2",
       "ta": "For roots 2, 2"
      }
     },
     {
      "text": {
       "en": "(Ax+B)e^(−2x)",
       "ta": "(Ax+B)e^(−2x)"
      },
      "whyWrong": {
       "en": "For roots −2, −2",
       "ta": "For roots −2, −2"
      }
     },
     {
      "text": {
       "en": "A cos 2x + B sin 2x",
       "ta": "A cos 2x + B sin 2x"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Ae^(−2x) + Be²ˣ",
       "ta": "Ae^(−2x) + Be²ˣ"
      },
      "whyWrong": {
       "en": "For roots ±2",
       "ta": "For roots ±2"
      }
     }
    ],
    "correctText": {
     "en": "A cos 2x + B sin 2x",
     "ta": "A cos 2x + B sin 2x"
    },
    "explanation": {
     "en": "m = ±2i.",
     "ta": "m = ±2i."
    },
    "fixed": true
   },
   {
    "id": "bm4-9",
    "q": {
     "en": "Differential equation of y = mx + c",
     "ta": "Differential equation of y = mx + c"
    },
    "options": [
     {
      "text": {
       "en": "y″ = 0",
       "ta": "y″ = 0"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "y = xy′ + c",
       "ta": "y = xy′ + c"
      },
      "whyWrong": {
       "en": "c is still present",
       "ta": "c is still present"
      }
     },
     {
      "text": {
       "en": "x dy + y dx = 0",
       "ta": "x dy + y dx = 0"
      },
      "whyWrong": {
       "en": "This is for xy = c",
       "ta": "This is for xy = c"
      }
     },
     {
      "text": {
       "en": "y dx − x dy = 0",
       "ta": "y dx − x dy = 0"
      },
      "whyWrong": {
       "en": "This is for y = mx",
       "ta": "This is for y = mx"
      }
     }
    ],
    "correctText": {
     "en": "y″ = 0",
     "ta": "y″ = 0"
    },
    "explanation": {
     "en": "Differentiate twice.",
     "ta": "Differentiate twice."
    },
    "fixed": true
   },
   {
    "id": "bm4-10",
    "q": {
     "en": "P.I. of y″ − 8y′ + 16y = 2e⁴ˣ",
     "ta": "P.I. of y″ − 8y′ + 16y = 2e⁴ˣ"
    },
    "options": [
     {
      "text": {
       "en": "x²e⁴ˣ/2!",
       "ta": "x²e⁴ˣ/2!"
      },
      "whyWrong": {
       "en": "The factor 2 is missed",
       "ta": "The factor 2 is missed"
      }
     },
     {
      "text": {
       "en": "e⁴ˣ/2!",
       "ta": "e⁴ˣ/2!"
      },
      "whyWrong": {
       "en": "x² is missing for a double root",
       "ta": "x² is missing for a double root"
      }
     },
     {
      "text": {
       "en": "x²e⁴ˣ",
       "ta": "x²e⁴ˣ"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "xe⁴ˣ",
       "ta": "xe⁴ˣ"
      },
      "whyWrong": {
       "en": "xe⁴ˣ suits a single root",
       "ta": "xe⁴ˣ suits a single root"
      }
     }
    ],
    "correctText": {
     "en": "x²e⁴ˣ",
     "ta": "x²e⁴ˣ"
    },
    "explanation": {
     "en": "2 × (x²/2) e⁴ˣ.",
     "ta": "2 × (x²/2) e⁴ˣ."
    },
    "fixed": true
   },
   {
    "id": "bm4-11",
    "q": {
     "en": "Solution of dx/dy + Px = 0",
     "ta": "Solution of dx/dy + Px = 0"
    },
    "options": [
     {
      "text": {
       "en": "x = ce^(py)",
       "ta": "x = ce^(py)"
      },
      "whyWrong": {
       "en": "This solves dx/dy − Px = 0",
       "ta": "This solves dx/dy − Px = 0"
      }
     },
     {
      "text": {
       "en": "x = ce^(−py)",
       "ta": "x = ce^(−py)"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "x = py + c",
       "ta": "x = py + c"
      },
      "whyWrong": {
       "en": "This solves dx/dy = p",
       "ta": "This solves dx/dy = p"
      }
     },
     {
      "text": {
       "en": "x = cy",
       "ta": "x = cy"
      },
      "whyWrong": {
       "en": "This solves dx/dy = x/y",
       "ta": "This solves dx/dy = x/y"
      }
     }
    ],
    "correctText": {
     "en": "x = ce^(−py)",
     "ta": "x = ce^(−py)"
    },
    "explanation": {
     "en": "dx/x = −P dy.",
     "ta": "dx/x = −P dy."
    },
    "fixed": true
   },
   {
    "id": "bm4-12",
    "q": {
     "en": "If sec²x is the I.F. of dy/dx + Py = Q, P =",
     "ta": "If sec²x is the I.F. of dy/dx + Py = Q, P ="
    },
    "options": [
     {
      "text": {
       "en": "2 tan x",
       "ta": "2 tan x"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "sec x",
       "ta": "sec x"
      },
      "whyWrong": {
       "en": "I.F. would be sec x + tan x",
       "ta": "I.F. would be sec x + tan x"
      }
     },
     {
      "text": {
       "en": "cos²x",
       "ta": "cos²x"
      },
      "whyWrong": {
       "en": "I.F. would not be sec²x",
       "ta": "I.F. would not be sec²x"
      }
     },
     {
      "text": {
       "en": "tan²x",
       "ta": "tan²x"
      },
      "whyWrong": {
       "en": "I.F. would be e^(tan x − x)",
       "ta": "I.F. would be e^(tan x − x)"
      }
     }
    ],
    "correctText": {
     "en": "2 tan x",
     "ta": "2 tan x"
    },
    "explanation": {
     "en": "∫2 tan x dx = log sec²x.",
     "ta": "∫2 tan x dx = log sec²x."
    },
    "fixed": true
   },
   {
    "id": "bm4-13",
    "q": {
     "en": "I.F. of x dy/dx − y = x²",
     "ta": "I.F. of x dy/dx − y = x²"
    },
    "options": [
     {
      "text": {
       "en": "−1/x",
       "ta": "−1/x"
      },
      "whyWrong": {
       "en": "−1/x is P itself",
       "ta": "−1/x is P itself"
      }
     },
     {
      "text": {
       "en": "1/x",
       "ta": "1/x"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "log x",
       "ta": "log x"
      },
      "whyWrong": {
       "en": "log x is ∫dx/x, not the factor",
       "ta": "log x is ∫dx/x, not the factor"
      }
     },
     {
      "text": {
       "en": "x",
       "ta": "x"
      },
      "whyWrong": {
       "en": "x would need P = 1/x",
       "ta": "x would need P = 1/x"
      }
     }
    ],
    "correctText": {
     "en": "1/x",
     "ta": "1/x"
    },
    "explanation": {
     "en": "P = −1/x.",
     "ta": "P = −1/x."
    },
    "fixed": true
   },
   {
    "id": "bm4-14",
    "q": {
     "en": "Solution of dy/dx + Py = Q",
     "ta": "Solution of dy/dx + Py = Q"
    },
    "options": [
     {
      "text": {
       "en": "y = ∫Qe^(∫P dx)dx + c",
       "ta": "y = ∫Qe^(∫P dx)dx + c"
      },
      "whyWrong": {
       "en": "I.F. is missing on the left",
       "ta": "I.F. is missing on the left"
      }
     },
     {
      "text": {
       "en": "y = ∫Qe^(−∫P dx)dx + c",
       "ta": "y = ∫Qe^(−∫P dx)dx + c"
      },
      "whyWrong": {
       "en": "Left side and sign are wrong",
       "ta": "Left side and sign are wrong"
      }
     },
     {
      "text": {
       "en": "ye^(∫P dx) = ∫Qe^(∫P dx)dx + c",
       "ta": "ye^(∫P dx) = ∫Qe^(∫P dx)dx + c"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "ye^(∫P dx) = ∫Qe^(−∫P dx)dx + C",
       "ta": "ye^(∫P dx) = ∫Qe^(−∫P dx)dx + C"
      },
      "whyWrong": {
       "en": "The exponent sign on the right is wrong",
       "ta": "The exponent sign on the right is wrong"
      }
     }
    ],
    "correctText": {
     "en": "ye^(∫P dx) = ∫Qe^(∫P dx)dx + c",
     "ta": "ye^(∫P dx) = ∫Qe^(∫P dx)dx + c"
    },
    "explanation": {
     "en": "y × I.F. = ∫Q × I.F. dx + c.",
     "ta": "y × I.F. = ∫Q × I.F. dx + c."
    },
    "fixed": true
   },
   {
    "id": "bm4-15",
    "q": {
     "en": "Eliminating A, B from y = e^(−2x)(A cos x + B sin x)",
     "ta": "Eliminating A, B from y = e^(−2x)(A cos x + B sin x)"
    },
    "options": [
     {
      "text": {
       "en": "y₂ − 4y₁ + 5y = 0",
       "ta": "y₂ − 4y₁ + 5y = 0"
      },
      "whyWrong": {
       "en": "Its roots are 2 ± i",
       "ta": "Its roots are 2 ± i"
      }
     },
     {
      "text": {
       "en": "y₂ + 4y − 5 = 0",
       "ta": "y₂ + 4y − 5 = 0"
      },
      "whyWrong": {
       "en": "It has no y₁ term",
       "ta": "It has no y₁ term"
      }
     },
     {
      "text": {
       "en": "y₂ − 4y₁ − 5y = 0",
       "ta": "y₂ − 4y₁ − 5y = 0"
      },
      "whyWrong": {
       "en": "Its roots are 5 and −1",
       "ta": "Its roots are 5 and −1"
      }
     },
     {
      "text": {
       "en": "y₂ + 4y₁ + 5y = 0",
       "ta": "y₂ + 4y₁ + 5y = 0"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "y₂ + 4y₁ + 5y = 0",
     "ta": "y₂ + 4y₁ + 5y = 0"
    },
    "explanation": {
     "en": "Roots −2 ± i: m² + 4m + 5 = 0.",
     "ta": "Roots −2 ± i: m² + 4m + 5 = 0."
    },
    "fixed": true
   },
   {
    "id": "bm4-16",
    "q": {
     "en": "P.I. of (D − a)²y = e^(ax)",
     "ta": "P.I. of (D − a)²y = e^(ax)"
    },
    "options": [
     {
      "text": {
       "en": "(x²/2)e^(ax)",
       "ta": "(x²/2)e^(ax)"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "xe^(ax)",
       "ta": "xe^(ax)"
      },
      "whyWrong": {
       "en": "For a single root",
       "ta": "For a single root"
      }
     },
     {
      "text": {
       "en": "(x/2)e^(ax)",
       "ta": "(x/2)e^(ax)"
      },
      "whyWrong": {
       "en": "Power of x must be 2",
       "ta": "Power of x must be 2"
      }
     },
     {
      "text": {
       "en": "x²e^(ax)",
       "ta": "x²e^(ax)"
      },
      "whyWrong": {
       "en": "Division by 2! is missing",
       "ta": "Division by 2! is missing"
      }
     }
    ],
    "correctText": {
     "en": "(x²/2)e^(ax)",
     "ta": "(x²/2)e^(ax)"
    },
    "explanation": {
     "en": "Double root: x²/2! e^(ax).",
     "ta": "Double root: x²/2! e^(ax)."
    },
    "fixed": true
   },
   {
    "id": "bm4-17",
    "q": {
     "en": "Differential equation of x² + y² = a²",
     "ta": "Differential equation of x² + y² = a²"
    },
    "options": [
     {
      "text": {
       "en": "x dy + y dx = 0",
       "ta": "x dy + y dx = 0"
      },
      "whyWrong": {
       "en": "This is for xy = c",
       "ta": "This is for xy = c"
      }
     },
     {
      "text": {
       "en": "y dx − x dy = 0",
       "ta": "y dx − x dy = 0"
      },
      "whyWrong": {
       "en": "This is for y = mx",
       "ta": "This is for y = mx"
      }
     },
     {
      "text": {
       "en": "x dx − y dy = 0",
       "ta": "x dx − y dy = 0"
      },
      "whyWrong": {
       "en": "This is for x² − y² = c",
       "ta": "This is for x² − y² = c"
      }
     },
     {
      "text": {
       "en": "x dx + y dy = 0",
       "ta": "x dx + y dy = 0"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "x dx + y dy = 0",
     "ta": "x dx + y dy = 0"
    },
    "explanation": {
     "en": "2x dx + 2y dy = 0.",
     "ta": "2x dx + 2y dy = 0."
    },
    "fixed": true
   },
   {
    "id": "bm4-18",
    "q": {
     "en": "C.F. of y″ − y′ = 0",
     "ta": "C.F. of y″ − y′ = 0"
    },
    "options": [
     {
      "text": {
       "en": "A + Beˣ",
       "ta": "A + Beˣ"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "(A+B)eˣ",
       "ta": "(A+B)eˣ"
      },
      "whyWrong": {
       "en": "Only one independent constant",
       "ta": "Only one independent constant"
      }
     },
     {
      "text": {
       "en": "(Ax+B)eˣ",
       "ta": "(Ax+B)eˣ"
      },
      "whyWrong": {
       "en": "For roots 1, 1",
       "ta": "For roots 1, 1"
      }
     },
     {
      "text": {
       "en": "(A+Bx)e^(−x)",
       "ta": "(A+Bx)e^(−x)"
      },
      "whyWrong": {
       "en": "For roots −1, −1",
       "ta": "For roots −1, −1"
      }
     }
    ],
    "correctText": {
     "en": "A + Beˣ",
     "ta": "A + Beˣ"
    },
    "explanation": {
     "en": "m = 0, 1.",
     "ta": "m = 0, 1."
    },
    "fixed": true
   },
   {
    "id": "bm4-19",
    "q": {
     "en": "P.I. of (3D² + D − 14)y = 13e²ˣ",
     "ta": "P.I. of (3D² + D − 14)y = 13e²ˣ"
    },
    "options": [
     {
      "text": {
       "en": "(x/2)e²ˣ",
       "ta": "(x/2)e²ˣ"
      },
      "whyWrong": {
       "en": "f′(2) is 13, not 2",
       "ta": "f′(2) is 13, not 2"
      }
     },
     {
      "text": {
       "en": "xe²ˣ",
       "ta": "xe²ˣ"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "(x²/2)e²ˣ",
       "ta": "(x²/2)e²ˣ"
      },
      "whyWrong": {
       "en": "2 is not a double root",
       "ta": "2 is not a double root"
      }
     },
     {
      "text": {
       "en": "13xe²ˣ",
       "ta": "13xe²ˣ"
      },
      "whyWrong": {
       "en": "13 cancels with f′(2)",
       "ta": "13 cancels with f′(2)"
      }
     }
    ],
    "correctText": {
     "en": "xe²ˣ",
     "ta": "xe²ˣ"
    },
    "explanation": {
     "en": "x·13e²ˣ/(6·2+1) = xe²ˣ.",
     "ta": "x·13e²ˣ/(6·2+1) = xe²ˣ."
    },
    "fixed": true
   },
   {
    "id": "bm4-20",
    "q": {
     "en": "General solution of dy/dx = cos x",
     "ta": "General solution of dy/dx = cos x"
    },
    "options": [
     {
      "text": {
       "en": "y = sin x + 1",
       "ta": "y = sin x + 1"
      },
      "whyWrong": {
       "en": "Only a particular solution",
       "ta": "Only a particular solution"
      }
     },
     {
      "text": {
       "en": "y = sin x − 2",
       "ta": "y = sin x − 2"
      },
      "whyWrong": {
       "en": "Only a particular solution",
       "ta": "Only a particular solution"
      }
     },
     {
      "text": {
       "en": "y = cos x + c",
       "ta": "y = cos x + c"
      },
      "whyWrong": {
       "en": "Its derivative is −sin x",
       "ta": "Its derivative is −sin x"
      }
     },
     {
      "text": {
       "en": "y = sin x + c",
       "ta": "y = sin x + c"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "y = sin x + c",
     "ta": "y = sin x + c"
    },
    "explanation": {
     "en": "∫cos x dx = sin x + c.",
     "ta": "∫cos x dx = sin x + c."
    },
    "fixed": true
   },
   {
    "id": "bm4-21",
    "q": {
     "en": "dy/dx = f(y/x) is solved by",
     "ta": "dy/dx = f(y/x) is solved by"
    },
    "options": [
     {
      "text": {
       "en": "y = vx",
       "ta": "y = vx"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "v = yx",
       "ta": "v = yx"
      },
      "whyWrong": {
       "en": "v must be y/x",
       "ta": "v must be y/x"
      }
     },
     {
      "text": {
       "en": "x = vy",
       "ta": "x = vy"
      },
      "whyWrong": {
       "en": "Used for dx/dy = f(x/y)",
       "ta": "Used for dx/dy = f(x/y)"
      }
     },
     {
      "text": {
       "en": "x = v",
       "ta": "x = v"
      },
      "whyWrong": {
       "en": "This only renames x",
       "ta": "This only renames x"
      }
     }
    ],
    "correctText": {
     "en": "y = vx",
     "ta": "y = vx"
    },
    "explanation": {
     "en": "y/x = v.",
     "ta": "y/x = v."
    },
    "fixed": true
   },
   {
    "id": "bm4-22",
    "q": {
     "en": "dx/dy = f(x/y) is solved by",
     "ta": "dx/dy = f(x/y) is solved by"
    },
    "options": [
     {
      "text": {
       "en": "x = vy",
       "ta": "x = vy"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "y = vx",
       "ta": "y = vx"
      },
      "whyWrong": {
       "en": "Used for dy/dx = f(y/x)",
       "ta": "Used for dy/dx = f(y/x)"
      }
     },
     {
      "text": {
       "en": "y = v",
       "ta": "y = v"
      },
      "whyWrong": {
       "en": "This only renames y",
       "ta": "This only renames y"
      }
     },
     {
      "text": {
       "en": "x = v",
       "ta": "x = v"
      },
      "whyWrong": {
       "en": "This only renames x",
       "ta": "This only renames x"
      }
     }
    ],
    "correctText": {
     "en": "x = vy",
     "ta": "x = vy"
    },
    "explanation": {
     "en": "x/y = v.",
     "ta": "x/y = v."
    },
    "fixed": true
   },
   {
    "id": "bm4-23",
    "q": {
     "en": "dy/dx = y(x−y)/(x(x+y)), y = vx: separable form",
     "ta": "dy/dx = y(x−y)/(x(x+y)), y = vx: separable form"
    },
    "options": [
     {
      "text": {
       "en": "2v²/(1+v) dv = dx/x",
       "ta": "2v²/(1+v) dv = dx/x"
      },
      "whyWrong": {
       "en": "The fraction is inverted and sign is wrong",
       "ta": "The fraction is inverted and sign is wrong"
      }
     },
     {
      "text": {
       "en": "2v²/(1+v) dv = −dx/x",
       "ta": "2v²/(1+v) dv = −dx/x"
      },
      "whyWrong": {
       "en": "The fraction is inverted",
       "ta": "The fraction is inverted"
      }
     },
     {
      "text": {
       "en": "2v²/(1−v) dv = dx/x",
       "ta": "2v²/(1−v) dv = dx/x"
      },
      "whyWrong": {
       "en": "Fraction and denominator are wrong",
       "ta": "Fraction and denominator are wrong"
      }
     },
     {
      "text": {
       "en": "(1+v)/(2v²) dv = −dx/x",
       "ta": "(1+v)/(2v²) dv = −dx/x"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "(1+v)/(2v²) dv = −dx/x",
     "ta": "(1+v)/(2v²) dv = −dx/x"
    },
    "explanation": {
     "en": "x dv/dx = −2v²/(1+v).",
     "ta": "x dv/dx = −2v²/(1+v)."
    },
    "fixed": true
   },
   {
    "id": "bm4-24",
    "q": {
     "en": "Which is homogeneous?",
     "ta": "Which is homogeneous?"
    },
    "options": [
     {
      "text": {
       "en": "(3x−5)dx = (4y−1)dy",
       "ta": "(3x−5)dx = (4y−1)dy"
      },
      "whyWrong": {
       "en": "Constants break homogeneity",
       "ta": "Constants break homogeneity"
      }
     },
     {
      "text": {
       "en": "xy dx − (x³+y³)dy = 0",
       "ta": "xy dx − (x³+y³)dy = 0"
      },
      "whyWrong": {
       "en": "Degrees 2 and 3 differ",
       "ta": "Degrees 2 and 3 differ"
      }
     },
     {
      "text": {
       "en": "y²dx + (x²−xy−y²)dy = 0",
       "ta": "y²dx + (x²−xy−y²)dy = 0"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "(x²+y)dx = (y²+x)dy",
       "ta": "(x²+y)dx = (y²+x)dy"
      },
      "whyWrong": {
       "en": "Degrees 2 and 1 differ",
       "ta": "Degrees 2 and 1 differ"
      }
     }
    ],
    "correctText": {
     "en": "y²dx + (x²−xy−y²)dy = 0",
     "ta": "y²dx + (x²−xy−y²)dy = 0"
    },
    "explanation": {
     "en": "All terms have degree 2.",
     "ta": "All terms have degree 2."
    },
    "fixed": true
   },
   {
    "id": "bm4-25",
    "q": {
     "en": "Solution of dy/dx = y/x + f(y/x)/f′(y/x)",
     "ta": "Solution of dy/dx = y/x + f(y/x)/f′(y/x)"
    },
    "options": [
     {
      "text": {
       "en": "f(y/x) = kx",
       "ta": "f(y/x) = kx"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "x f(y/x) = k",
       "ta": "x f(y/x) = k"
      },
      "whyWrong": {
       "en": "This needs f′/f dv = −dx/x",
       "ta": "This needs f′/f dv = −dx/x"
      }
     },
     {
      "text": {
       "en": "f(y/x) = ky",
       "ta": "f(y/x) = ky"
      },
      "whyWrong": {
       "en": "The right side must be x, not y",
       "ta": "The right side must be x, not y"
      }
     },
     {
      "text": {
       "en": "y f(y/x) = k",
       "ta": "y f(y/x) = k"
      },
      "whyWrong": {
       "en": "y does not separate this way",
       "ta": "y does not separate this way"
      }
     }
    ],
    "correctText": {
     "en": "f(y/x) = kx",
     "ta": "f(y/x) = kx"
    },
    "explanation": {
     "en": "f′(v)dv/f(v) = dx/x.",
     "ta": "f′(v)dv/f(v) = dx/x."
    },
    "fixed": true
   }
  ]
 },
 {
  "num": 5,
  "en": "Numerical Methods",
  "ta": "Numerical Methods",
  "bookBack": [
   {
    "id": "bm5-1",
    "q": {
     "en": "Δ²y₀ =",
     "ta": "Δ²y₀ ="
    },
    "options": [
     {
      "text": {
       "en": "y₂ − 2y₁ + y₀",
       "ta": "y₂ − 2y₁ + y₀"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "y₂ + 2y₁ − y₀",
       "ta": "y₂ + 2y₁ − y₀"
      },
      "whyWrong": {
       "en": "The signs of 2y₁ and y₀ are wrong",
       "ta": "The signs of 2y₁ and y₀ are wrong"
      }
     },
     {
      "text": {
       "en": "y₂ + 2y₁ + y₀",
       "ta": "y₂ + 2y₁ + y₀"
      },
      "whyWrong": {
       "en": "Differences need a minus on 2y₁",
       "ta": "Differences need a minus on 2y₁"
      }
     },
     {
      "text": {
       "en": "y₂ + y₁ + 2y₀",
       "ta": "y₂ + y₁ + 2y₀"
      },
      "whyWrong": {
       "en": "This is not a difference formula",
       "ta": "This is not a difference formula"
      }
     }
    ],
    "correctText": {
     "en": "y₂ − 2y₁ + y₀",
     "ta": "y₂ − 2y₁ + y₀"
    },
    "explanation": {
     "en": "Δ²y₀ = Δy₁ − Δy₀.",
     "ta": "Δ²y₀ = Δy₁ − Δy₀."
    },
    "fixed": true
   },
   {
    "id": "bm5-2",
    "q": {
     "en": "Δf(x) =",
     "ta": "Δf(x) ="
    },
    "options": [
     {
      "text": {
       "en": "f(x+h)",
       "ta": "f(x+h)"
      },
      "whyWrong": {
       "en": "f(x+h) is Ef(x)",
       "ta": "f(x+h) is Ef(x)"
      }
     },
     {
      "text": {
       "en": "f(x) − f(x+h)",
       "ta": "f(x) − f(x+h)"
      },
      "whyWrong": {
       "en": "This is −Δf(x)",
       "ta": "This is −Δf(x)"
      }
     },
     {
      "text": {
       "en": "f(x+h) − f(x)",
       "ta": "f(x+h) − f(x)"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "f(x) − f(x−h)",
       "ta": "f(x) − f(x−h)"
      },
      "whyWrong": {
       "en": "This is ∇f(x)",
       "ta": "This is ∇f(x)"
      }
     }
    ],
    "correctText": {
     "en": "f(x+h) − f(x)",
     "ta": "f(x+h) − f(x)"
    },
    "explanation": {
     "en": "Definition of the forward difference.",
     "ta": "Definition of the forward difference."
    },
    "fixed": true
   },
   {
    "id": "bm5-3",
    "q": {
     "en": "E ≡",
     "ta": "E ≡"
    },
    "options": [
     {
      "text": {
       "en": "1 + Δ",
       "ta": "1 + Δ"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "1 − Δ",
       "ta": "1 − Δ"
      },
      "whyWrong": {
       "en": "1 − Δ is not E",
       "ta": "1 − Δ is not E"
      }
     },
     {
      "text": {
       "en": "1 + ∇",
       "ta": "1 + ∇"
      },
      "whyWrong": {
       "en": "E = (1 − ∇)⁻¹, not 1 + ∇",
       "ta": "E = (1 − ∇)⁻¹, not 1 + ∇"
      }
     },
     {
      "text": {
       "en": "1 − ∇",
       "ta": "1 − ∇"
      },
      "whyWrong": {
       "en": "1 − ∇ equals E⁻¹",
       "ta": "1 − ∇ equals E⁻¹"
      }
     }
    ],
    "correctText": {
     "en": "1 + Δ",
     "ta": "1 + Δ"
    },
    "explanation": {
     "en": "Ef(x) = f(x) + Δf(x).",
     "ta": "Ef(x) = f(x) + Δf(x)."
    },
    "fixed": true
   },
   {
    "id": "bm5-4",
    "q": {
     "en": "If h = 1, then Δ(x²) =",
     "ta": "If h = 1, then Δ(x²) ="
    },
    "options": [
     {
      "text": {
       "en": "2x",
       "ta": "2x"
      },
      "whyWrong": {
       "en": "2x is the derivative of x²",
       "ta": "2x is the derivative of x²"
      }
     },
     {
      "text": {
       "en": "2x − 1",
       "ta": "2x − 1"
      },
      "whyWrong": {
       "en": "2x − 1 is ∇(x²)",
       "ta": "2x − 1 is ∇(x²)"
      }
     },
     {
      "text": {
       "en": "2x + 1",
       "ta": "2x + 1"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "1 is Δx",
       "ta": "1 is Δx"
      }
     }
    ],
    "correctText": {
     "en": "2x + 1",
     "ta": "2x + 1"
    },
    "explanation": {
     "en": "(x+1)² − x² = 2x + 1.",
     "ta": "(x+1)² − x² = 2x + 1."
    },
    "fixed": true
   },
   {
    "id": "bm5-5",
    "q": {
     "en": "If c is a constant, Δc =",
     "ta": "If c is a constant, Δc ="
    },
    "options": [
     {
      "text": {
       "en": "c",
       "ta": "c"
      },
      "whyWrong": {
       "en": "Ec = c, but Δc is not c",
       "ta": "Ec = c, but Δc is not c"
      }
     },
     {
      "text": {
       "en": "Δ",
       "ta": "Δ"
      },
      "whyWrong": {
       "en": "Δ is only an operator",
       "ta": "Δ is only an operator"
      }
     },
     {
      "text": {
       "en": "Δ²",
       "ta": "Δ²"
      },
      "whyWrong": {
       "en": "Δ² is an operator, not a value",
       "ta": "Δ² is an operator, not a value"
      }
     },
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "0",
     "ta": "0"
    },
    "explanation": {
     "en": "c − c = 0.",
     "ta": "c − c = 0."
    },
    "fixed": true
   },
   {
    "id": "bm5-6",
    "q": {
     "en": "ΔᵐΔⁿf(x) =",
     "ta": "ΔᵐΔⁿf(x) ="
    },
    "options": [
     {
      "text": {
       "en": "Δ^(m+n) f(x)",
       "ta": "Δ^(m+n) f(x)"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Δᵐ f(x)",
       "ta": "Δᵐ f(x)"
      },
      "whyWrong": {
       "en": "Δⁿ is dropped",
       "ta": "Δⁿ is dropped"
      }
     },
     {
      "text": {
       "en": "Δⁿ f(x)",
       "ta": "Δⁿ f(x)"
      },
      "whyWrong": {
       "en": "Δᵐ is dropped",
       "ta": "Δᵐ is dropped"
      }
     },
     {
      "text": {
       "en": "Δ^(m−n) f(x)",
       "ta": "Δ^(m−n) f(x)"
      },
      "whyWrong": {
       "en": "This is ΔᵐΔ⁻ⁿ",
       "ta": "This is ΔᵐΔ⁻ⁿ"
      }
     }
    ],
    "correctText": {
     "en": "Δ^(m+n) f(x)",
     "ta": "Δ^(m+n) f(x)"
    },
    "explanation": {
     "en": "Index law.",
     "ta": "Index law."
    },
    "fixed": true
   },
   {
    "id": "bm5-7",
    "q": {
     "en": "Δⁿ[Δ⁻ⁿf(x)] =",
     "ta": "Δⁿ[Δ⁻ⁿf(x)] ="
    },
    "options": [
     {
      "text": {
       "en": "f(2x)",
       "ta": "f(2x)"
      },
      "whyWrong": {
       "en": "x is not doubled",
       "ta": "x is not doubled"
      }
     },
     {
      "text": {
       "en": "f(x+h)",
       "ta": "f(x+h)"
      },
      "whyWrong": {
       "en": "f(x+h) is Ef(x)",
       "ta": "f(x+h) is Ef(x)"
      }
     },
     {
      "text": {
       "en": "f(x)",
       "ta": "f(x)"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Δf(x)",
       "ta": "Δf(x)"
      },
      "whyWrong": {
       "en": "Δf(x) needs one extra Δ",
       "ta": "Δf(x) needs one extra Δ"
      }
     }
    ],
    "correctText": {
     "en": "f(x)",
     "ta": "f(x)"
    },
    "explanation": {
     "en": "Δ^(n−n) = 1.",
     "ta": "Δ^(n−n) = 1."
    },
    "fixed": true
   },
   {
    "id": "bm5-8",
    "q": {
     "en": "Ef(x) =",
     "ta": "Ef(x) ="
    },
    "options": [
     {
      "text": {
       "en": "f(x−h)",
       "ta": "f(x−h)"
      },
      "whyWrong": {
       "en": "f(x−h) is E⁻¹f(x)",
       "ta": "f(x−h) is E⁻¹f(x)"
      }
     },
     {
      "text": {
       "en": "f(x)",
       "ta": "f(x)"
      },
      "whyWrong": {
       "en": "f(x) is E⁰f(x)",
       "ta": "f(x) is E⁰f(x)"
      }
     },
     {
      "text": {
       "en": "f(x+h)",
       "ta": "f(x+h)"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "f(x+2h)",
       "ta": "f(x+2h)"
      },
      "whyWrong": {
       "en": "f(x+2h) is E²f(x)",
       "ta": "f(x+2h) is E²f(x)"
      }
     }
    ],
    "correctText": {
     "en": "f(x+h)",
     "ta": "f(x+h)"
    },
    "explanation": {
     "en": "E shifts by h.",
     "ta": "E shifts by h."
    },
    "fixed": true
   },
   {
    "id": "bm5-9",
    "q": {
     "en": "∇ ≡",
     "ta": "∇ ≡"
    },
    "options": [
     {
      "text": {
       "en": "1 + E",
       "ta": "1 + E"
      },
      "whyWrong": {
       "en": "1 + E is not ∇",
       "ta": "1 + E is not ∇"
      }
     },
     {
      "text": {
       "en": "1 − E",
       "ta": "1 − E"
      },
      "whyWrong": {
       "en": "1 − E equals −Δ",
       "ta": "1 − E equals −Δ"
      }
     },
     {
      "text": {
       "en": "1 − E⁻¹",
       "ta": "1 − E⁻¹"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "1 + E⁻¹",
       "ta": "1 + E⁻¹"
      },
      "whyWrong": {
       "en": "It needs a minus sign",
       "ta": "It needs a minus sign"
      }
     }
    ],
    "correctText": {
     "en": "1 − E⁻¹",
     "ta": "1 − E⁻¹"
    },
    "explanation": {
     "en": "∇f(x) = f(x) − f(x−h).",
     "ta": "∇f(x) = f(x) − f(x−h)."
    },
    "fixed": true
   },
   {
    "id": "bm5-10",
    "q": {
     "en": "∇f(a) =",
     "ta": "∇f(a) ="
    },
    "options": [
     {
      "text": {
       "en": "f(a) + f(a−h)",
       "ta": "f(a) + f(a−h)"
      },
      "whyWrong": {
       "en": "A difference cannot be a sum",
       "ta": "A difference cannot be a sum"
      }
     },
     {
      "text": {
       "en": "f(a) − f(a+h)",
       "ta": "f(a) − f(a+h)"
      },
      "whyWrong": {
       "en": "This is −Δf(a)",
       "ta": "This is −Δf(a)"
      }
     },
     {
      "text": {
       "en": "f(a) − f(a−h)",
       "ta": "f(a) − f(a−h)"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "f(a)",
       "ta": "f(a)"
      },
      "whyWrong": {
       "en": "The earlier value is not subtracted",
       "ta": "The earlier value is not subtracted"
      }
     }
    ],
    "correctText": {
     "en": "f(a) − f(a−h)",
     "ta": "f(a) − f(a−h)"
    },
    "explanation": {
     "en": "Backward difference.",
     "ta": "Backward difference."
    },
    "fixed": true
   },
   {
    "id": "bm5-11",
    "q": {
     "en": "Lagrange’s formula for (x₀,y₀), (x₁,y₁)",
     "ta": "Lagrange’s formula for (x₀,y₀), (x₁,y₁)"
    },
    "options": [
     {
      "text": {
       "en": "(x−x₁)/(x₀−x₁) y₀ + (x−x₀)/(x₁−x₀) y₁",
       "ta": "(x−x₁)/(x₀−x₁) y₀ + (x−x₀)/(x₁−x₀) y₁"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "(x₁−x)/(x₀−x₁) y₀ + (x−x₀)/(x₁−x₀) y₁",
       "ta": "(x₁−x)/(x₀−x₁) y₀ + (x−x₀)/(x₁−x₀) y₁"
      },
      "whyWrong": {
       "en": "At x = x₀ it gives −y₀",
       "ta": "At x = x₀ it gives −y₀"
      }
     },
     {
      "text": {
       "en": "(x−x₁)/(x₀−x₁) y₁ + (x−x₀)/(x₁−x₀) y₀",
       "ta": "(x−x₁)/(x₀−x₁) y₁ + (x−x₀)/(x₁−x₀) y₀"
      },
      "whyWrong": {
       "en": "y₀ and y₁ are swapped",
       "ta": "y₀ and y₁ are swapped"
      }
     },
     {
      "text": {
       "en": "(x₁−x)/(x₀−x₁) y₁ + (x−x₀)/(x₁−x₀) y₀",
       "ta": "(x₁−x)/(x₀−x₁) y₁ + (x−x₀)/(x₁−x₀) y₀"
      },
      "whyWrong": {
       "en": "y swapped and sign wrong",
       "ta": "y swapped and sign wrong"
      }
     }
    ],
    "correctText": {
     "en": "(x−x₁)/(x₀−x₁) y₀ + (x−x₀)/(x₁−x₀) y₁",
     "ta": "(x−x₁)/(x₀−x₁) y₀ + (x−x₀)/(x₁−x₀) y₁"
    },
    "explanation": {
     "en": "At x = x₀ it gives y₀.",
     "ta": "At x = x₀ it gives y₀."
    },
    "fixed": true
   },
   {
    "id": "bm5-12",
    "q": {
     "en": "Lagrange’s formula is used for",
     "ta": "Lagrange’s formula is used for"
    },
    "options": [
     {
      "text": {
       "en": "Equal intervals only",
       "ta": "Equal intervals only"
      },
      "whyWrong": {
       "en": "It also works for unequal intervals",
       "ta": "It also works for unequal intervals"
      }
     },
     {
      "text": {
       "en": "Unequal intervals only",
       "ta": "Unequal intervals only"
      },
      "whyWrong": {
       "en": "It also works for equal intervals",
       "ta": "It also works for equal intervals"
      }
     },
     {
      "text": {
       "en": "Both equal and unequal intervals",
       "ta": "Both equal and unequal intervals"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "None of these",
       "ta": "None of these"
      },
      "whyWrong": {
       "en": "A correct option is listed",
       "ta": "A correct option is listed"
      }
     }
    ],
    "correctText": {
     "en": "Both equal and unequal intervals",
     "ta": "Both equal and unequal intervals"
    },
    "explanation": {
     "en": "It needs no equal spacing.",
     "ta": "It needs no equal spacing."
    },
    "fixed": true
   },
   {
    "id": "bm5-13",
    "q": {
     "en": "f(x) = x² + 2x + 2, h = 1: Δf(x) =",
     "ta": "f(x) = x² + 2x + 2, h = 1: Δf(x) ="
    },
    "options": [
     {
      "text": {
       "en": "2x − 3",
       "ta": "2x − 3"
      },
      "whyWrong": {
       "en": "At x = 0, Δf = 3, not −3",
       "ta": "At x = 0, Δf = 3, not −3"
      }
     },
     {
      "text": {
       "en": "2x + 3",
       "ta": "2x + 3"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "x + 3",
       "ta": "x + 3"
      },
      "whyWrong": {
       "en": "The coefficient of x is 2",
       "ta": "The coefficient of x is 2"
      }
     },
     {
      "text": {
       "en": "x − 3",
       "ta": "x − 3"
      },
      "whyWrong": {
       "en": "Wrong coefficient and sign",
       "ta": "Wrong coefficient and sign"
      }
     }
    ],
    "correctText": {
     "en": "2x + 3",
     "ta": "2x + 3"
    },
    "explanation": {
     "en": "f(x+1) − f(x) = 2x + 3.",
     "ta": "f(x+1) − f(x) = 2x + 3."
    },
    "fixed": true
   },
   {
    "id": "bm5-14",
    "q": {
     "en": "x: 5, 6, 9, 11; y: 12, 13, 15, 18: Δ³y₀ =",
     "ta": "x: 5, 6, 9, 11; y: 12, 13, 15, 18: Δ³y₀ ="
    },
    "options": [
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "1 is Δ²y₀",
       "ta": "1 is Δ²y₀"
      }
     },
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "2",
       "ta": "2"
      },
      "whyWrong": {
       "en": "2 is Δy₁",
       "ta": "2 is Δy₁"
      }
     },
     {
      "text": {
       "en": "−1",
       "ta": "−1"
      },
      "whyWrong": {
       "en": "−1 is not in the difference table",
       "ta": "−1 is not in the difference table"
      }
     }
    ],
    "correctText": {
     "en": "0",
     "ta": "0"
    },
    "explanation": {
     "en": "Δy: 1,2,3; Δ²y: 1,1; Δ³y = 0.",
     "ta": "Δy: 1,2,3; Δ²y: 1,1; Δ³y = 0."
    },
    "fixed": true
   }
  ]
 },
 {
  "num": 6,
  "en": "Random Variable and Mathematical Expectation",
  "ta": "Random Variable and Mathematical Expectation",
  "bookBack": [
   {
    "id": "bm6-1",
    "q": {
     "en": "Sum of (value × probability), a weighted average, is called",
     "ta": "Sum of (value × probability), a weighted average, is called"
    },
    "options": [
     {
      "text": {
       "en": "Discrete value",
       "ta": "Discrete value"
      },
      "whyWrong": {
       "en": "A discrete value is one separate value",
       "ta": "A discrete value is one separate value"
      }
     },
     {
      "text": {
       "en": "Weighted value",
       "ta": "Weighted value"
      },
      "whyWrong": {
       "en": "A weighted value is one value times its weight",
       "ta": "A weighted value is one value times its weight"
      }
     },
     {
      "text": {
       "en": "Expected value",
       "ta": "Expected value"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Cumulative value",
       "ta": "Cumulative value"
      },
      "whyWrong": {
       "en": "A cumulative value is a running total",
       "ta": "A cumulative value is a running total"
      }
     }
    ],
    "correctText": {
     "en": "Expected value",
     "ta": "Expected value"
    },
    "explanation": {
     "en": "E(X) = Σx p(x).",
     "ta": "E(X) = Σx p(x)."
    },
    "fixed": true
   },
   {
    "id": "bm6-2",
    "q": {
     "en": "Demand 21, 19, 22; probabilities 0.29, 0.40, 0.35; profit 0.50 per unit. Expected profits are",
     "ta": "Demand 21, 19, 22; probabilities 0.29, 0.40, 0.35; profit 0.50 per unit. Expected profits are"
    },
    "options": [
     {
      "text": {
       "en": "21, 19, 22",
       "ta": "21, 19, 22"
      },
      "whyWrong": {
       "en": "These are the demands",
       "ta": "These are the demands"
      }
     },
     {
      "text": {
       "en": "21.5, 19.5, 22.5",
       "ta": "21.5, 19.5, 22.5"
      },
      "whyWrong": {
       "en": "This adds 0.50 instead of multiplying",
       "ta": "This adds 0.50 instead of multiplying"
      }
     },
     {
      "text": {
       "en": "0.29, 0.40, 0.35",
       "ta": "0.29, 0.40, 0.35"
      },
      "whyWrong": {
       "en": "These are the probabilities",
       "ta": "These are the probabilities"
      }
     },
     {
      "text": {
       "en": "3.045, 3.8, 3.85",
       "ta": "3.045, 3.8, 3.85"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "3.045, 3.8, 3.85",
     "ta": "3.045, 3.8, 3.85"
    },
    "explanation": {
     "en": "demand × probability × 0.50.",
     "ta": "demand × probability × 0.50."
    },
    "fixed": true
   },
   {
    "id": "bm6-3",
    "q": {
     "en": "Probability that X is less than or equal to a value is",
     "ta": "Probability that X is less than or equal to a value is"
    },
    "options": [
     {
      "text": {
       "en": "Discrete probability",
       "ta": "Discrete probability"
      },
      "whyWrong": {
       "en": "Probability at separate points",
       "ta": "Probability at separate points"
      }
     },
     {
      "text": {
       "en": "Cumulative probability",
       "ta": "Cumulative probability"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Marginal probability",
       "ta": "Marginal probability"
      },
      "whyWrong": {
       "en": "Probability of one variable in a joint table",
       "ta": "Probability of one variable in a joint table"
      }
     },
     {
      "text": {
       "en": "Continuous probability",
       "ta": "Continuous probability"
      },
      "whyWrong": {
       "en": "Probability over an interval of a continuous variable",
       "ta": "Probability over an interval of a continuous variable"
      }
     }
    ],
    "correctText": {
     "en": "Cumulative probability",
     "ta": "Cumulative probability"
    },
    "explanation": {
     "en": "F(x) = P(X ≤ x).",
     "ta": "F(x) = P(X ≤ x)."
    },
    "fixed": true
   },
   {
    "id": "bm6-4",
    "q": {
     "en": "E(X) = 5, E(Y) = −2: E(X − Y) =",
     "ta": "E(X) = 5, E(Y) = −2: E(X − Y) ="
    },
    "options": [
     {
      "text": {
       "en": "3",
       "ta": "3"
      },
      "whyWrong": {
       "en": "3 is E(X + Y)",
       "ta": "3 is E(X + Y)"
      }
     },
     {
      "text": {
       "en": "5",
       "ta": "5"
      },
      "whyWrong": {
       "en": "5 is E(X)",
       "ta": "5 is E(X)"
      }
     },
     {
      "text": {
       "en": "7",
       "ta": "7"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "−2",
       "ta": "−2"
      },
      "whyWrong": {
       "en": "−2 is E(Y)",
       "ta": "−2 is E(Y)"
      }
     }
    ],
    "correctText": {
     "en": "7",
     "ta": "7"
    },
    "explanation": {
     "en": "5 − (−2) = 7.",
     "ta": "5 − (−2) = 7."
    },
    "fixed": true
   },
   {
    "id": "bm6-5",
    "q": {
     "en": "A variable taking any value between two points is",
     "ta": "A variable taking any value between two points is"
    },
    "options": [
     {
      "text": {
       "en": "Discrete random variable",
       "ta": "Discrete random variable"
      },
      "whyWrong": {
       "en": "It takes only countable values",
       "ta": "It takes only countable values"
      }
     },
     {
      "text": {
       "en": "Continuous random variable",
       "ta": "Continuous random variable"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Discrete sample space",
       "ta": "Discrete sample space"
      },
      "whyWrong": {
       "en": "A sample space is a set of outcomes",
       "ta": "A sample space is a set of outcomes"
      }
     },
     {
      "text": {
       "en": "Random variable",
       "ta": "Random variable"
      },
      "whyWrong": {
       "en": "General term covering both types",
       "ta": "General term covering both types"
      }
     }
    ],
    "correctText": {
     "en": "Continuous random variable",
     "ta": "Continuous random variable"
    },
    "explanation": {
     "en": "It takes every value in an interval.",
     "ta": "It takes every value in an interval."
    },
    "fixed": true
   },
   {
    "id": "bm6-6",
    "q": {
     "en": "The formula giving the distribution of a continuous variable is",
     "ta": "The formula giving the distribution of a continuous variable is"
    },
    "options": [
     {
      "text": {
       "en": "Probability distribution",
       "ta": "Probability distribution"
      },
      "whyWrong": {
       "en": "A general listing of probabilities",
       "ta": "A general listing of probabilities"
      }
     },
     {
      "text": {
       "en": "Distribution function",
       "ta": "Distribution function"
      },
      "whyWrong": {
       "en": "F(x) = P(X ≤ x)",
       "ta": "F(x) = P(X ≤ x)"
      }
     },
     {
      "text": {
       "en": "Probability density function",
       "ta": "Probability density function"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Mathematical expectation",
       "ta": "Mathematical expectation"
      },
      "whyWrong": {
       "en": "The mean E(X)",
       "ta": "The mean E(X)"
      }
     }
    ],
    "correctText": {
     "en": "Probability density function",
     "ta": "Probability density function"
    },
    "explanation": {
     "en": "f(x) is the p.d.f.",
     "ta": "f(x) is the p.d.f."
    },
    "fixed": true
   },
   {
    "id": "bm6-7",
    "q": {
     "en": "Expected value of a discrete variable X is",
     "ta": "Expected value of a discrete variable X is"
    },
    "options": [
     {
      "text": {
       "en": "Σf(x)",
       "ta": "Σf(x)"
      },
      "whyWrong": {
       "en": "Σ of probabilities is just 1",
       "ta": "Σ of probabilities is just 1"
      }
     },
     {
      "text": {
       "en": "Σ[x + f(x)]",
       "ta": "Σ[x + f(x)]"
      },
      "whyWrong": {
       "en": "Values are multiplied, not added",
       "ta": "Values are multiplied, not added"
      }
     },
     {
      "text": {
       "en": "Σf(x) + x",
       "ta": "Σf(x) + x"
      },
      "whyWrong": {
       "en": "x must be inside as a product",
       "ta": "x must be inside as a product"
      }
     },
     {
      "text": {
       "en": "Σx p(x)",
       "ta": "Σx p(x)"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "Σx p(x)",
     "ta": "Σx p(x)"
    },
    "explanation": {
     "en": "E(X) = Σx p(x).",
     "ta": "E(X) = Σx p(x)."
    },
    "fixed": true
   },
   {
    "id": "bm6-8",
    "q": {
     "en": "Which is NOT possible in a probability distribution?",
     "ta": "Which is NOT possible in a probability distribution?"
    },
    "options": [
     {
      "text": {
       "en": "Σp(x) ≥ 0",
       "ta": "Σp(x) ≥ 0"
      },
      "whyWrong": {
       "en": "This is true since the sum is 1",
       "ta": "This is true since the sum is 1"
      }
     },
     {
      "text": {
       "en": "Σp(x) = 1",
       "ta": "Σp(x) = 1"
      },
      "whyWrong": {
       "en": "This is always true",
       "ta": "This is always true"
      }
     },
     {
      "text": {
       "en": "Σx p(x) = 2",
       "ta": "Σx p(x) = 2"
      },
      "whyWrong": {
       "en": "A mean of 2 is possible",
       "ta": "A mean of 2 is possible"
      }
     },
     {
      "text": {
       "en": "p(x) = −0.5",
       "ta": "p(x) = −0.5"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "p(x) = −0.5",
     "ta": "p(x) = −0.5"
    },
    "explanation": {
     "en": "Probability cannot be negative.",
     "ta": "Probability cannot be negative."
    },
    "fixed": true
   },
   {
    "id": "bm6-9",
    "q": {
     "en": "If c is a constant, E(c) =",
     "ta": "If c is a constant, E(c) ="
    },
    "options": [
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "0 is V(c)",
       "ta": "0 is V(c)"
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "1 is the total probability",
       "ta": "1 is the total probability"
      }
     },
     {
      "text": {
       "en": "c f(c)",
       "ta": "c f(c)"
      },
      "whyWrong": {
       "en": "f(c) is not needed since Σf = 1",
       "ta": "f(c) is not needed since Σf = 1"
      }
     },
     {
      "text": {
       "en": "c",
       "ta": "c"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "c",
     "ta": "c"
    },
    "explanation": {
     "en": "The mean of a constant is itself.",
     "ta": "The mean of a constant is itself."
    },
    "fixed": true
   },
   {
    "id": "bm6-10",
    "q": {
     "en": "A discrete distribution may be shown by",
     "ta": "A discrete distribution may be shown by"
    },
    "options": [
     {
      "text": {
       "en": "Table",
       "ta": "Table"
      },
      "whyWrong": {
       "en": "A graph and equation also work",
       "ta": "A graph and equation also work"
      }
     },
     {
      "text": {
       "en": "Graph",
       "ta": "Graph"
      },
      "whyWrong": {
       "en": "A table and equation also work",
       "ta": "A table and equation also work"
      }
     },
     {
      "text": {
       "en": "Equation",
       "ta": "Equation"
      },
      "whyWrong": {
       "en": "A table and graph also work",
       "ta": "A table and graph also work"
      }
     },
     {
      "text": {
       "en": "All of these",
       "ta": "All of these"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "All of these",
     "ta": "All of these"
    },
    "explanation": {
     "en": "All three are valid.",
     "ta": "All three are valid."
    },
    "fixed": true
   },
   {
    "id": "bm6-11",
    "q": {
     "en": "A p.d.f. may be shown by",
     "ta": "A p.d.f. may be shown by"
    },
    "options": [
     {
      "text": {
       "en": "Table",
       "ta": "Table"
      },
      "whyWrong": {
       "en": "Uncountable values cannot be tabled",
       "ta": "Uncountable values cannot be tabled"
      }
     },
     {
      "text": {
       "en": "Graph",
       "ta": "Graph"
      },
      "whyWrong": {
       "en": "An equation also works",
       "ta": "An equation also works"
      }
     },
     {
      "text": {
       "en": "Equation",
       "ta": "Equation"
      },
      "whyWrong": {
       "en": "A graph also works",
       "ta": "A graph also works"
      }
     },
     {
      "text": {
       "en": "Both (b) and (c)",
       "ta": "Both (b) and (c)"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "Both (b) and (c)",
     "ta": "Both (b) and (c)"
    },
    "explanation": {
     "en": "A curve or a formula.",
     "ta": "A curve or a formula."
    },
    "fixed": true
   },
   {
    "id": "bm6-12",
    "q": {
     "en": "For a continuous variable, P(X = c) is",
     "ta": "For a continuous variable, P(X = c) is"
    },
    "options": [
     {
      "text": {
       "en": "Zero",
       "ta": "Zero"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "One",
       "ta": "One"
      },
      "whyWrong": {
       "en": "1 is the total area",
       "ta": "1 is the total area"
      }
     },
     {
      "text": {
       "en": "Negative",
       "ta": "Negative"
      },
      "whyWrong": {
       "en": "Probability is never negative",
       "ta": "Probability is never negative"
      }
     },
     {
      "text": {
       "en": "Does not exist",
       "ta": "Does not exist"
      },
      "whyWrong": {
       "en": "It exists and equals 0",
       "ta": "It exists and equals 0"
      }
     }
    ],
    "correctText": {
     "en": "Zero",
     "ta": "Zero"
    },
    "explanation": {
     "en": "The area over a point is 0.",
     "ta": "The area over a point is 0."
    },
    "fixed": true
   },
   {
    "id": "bm6-13",
    "q": {
     "en": "E[X − E(X)] =",
     "ta": "E[X − E(X)] ="
    },
    "options": [
     {
      "text": {
       "en": "E(X)",
       "ta": "E(X)"
      },
      "whyWrong": {
       "en": "E(X) is the mean",
       "ta": "E(X) is the mean"
      }
     },
     {
      "text": {
       "en": "V(X)",
       "ta": "V(X)"
      },
      "whyWrong": {
       "en": "V(X) needs the square",
       "ta": "V(X) needs the square"
      }
     },
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "E(X) − X",
       "ta": "E(X) − X"
      },
      "whyWrong": {
       "en": "An expectation is a number, free of X",
       "ta": "An expectation is a number, free of X"
      }
     }
    ],
    "correctText": {
     "en": "0",
     "ta": "0"
    },
    "explanation": {
     "en": "E(X) − E(X) = 0.",
     "ta": "E(X) − E(X) = 0."
    },
    "fixed": true
   },
   {
    "id": "bm6-14",
    "q": {
     "en": "E[X − E(X)]² is",
     "ta": "E[X − E(X)]² is"
    },
    "options": [
     {
      "text": {
       "en": "E(X)",
       "ta": "E(X)"
      },
      "whyWrong": {
       "en": "E(X) is the mean",
       "ta": "E(X) is the mean"
      }
     },
     {
      "text": {
       "en": "E(X²)",
       "ta": "E(X²)"
      },
      "whyWrong": {
       "en": "E(X²) is the second raw moment",
       "ta": "E(X²) is the second raw moment"
      }
     },
     {
      "text": {
       "en": "V(X)",
       "ta": "V(X)"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "S.D.(X)",
       "ta": "S.D.(X)"
      },
      "whyWrong": {
       "en": "S.D. is the square root of this",
       "ta": "S.D. is the square root of this"
      }
     }
    ],
    "correctText": {
     "en": "V(X)",
     "ta": "V(X)"
    },
    "explanation": {
     "en": "Definition of variance.",
     "ta": "Definition of variance."
    },
    "fixed": true
   },
   {
    "id": "bm6-15",
    "q": {
     "en": "Negative values of a random variable have",
     "ta": "Negative values of a random variable have"
    },
    "options": [
     {
      "text": {
       "en": "Positive probabilities",
       "ta": "Positive probabilities"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Negative probabilities",
       "ta": "Negative probabilities"
      },
      "whyWrong": {
       "en": "Probability cannot be negative",
       "ta": "Probability cannot be negative"
      }
     },
     {
      "text": {
       "en": "Constant probabilities",
       "ta": "Constant probabilities"
      },
      "whyWrong": {
       "en": "They need not be equal",
       "ta": "They need not be equal"
      }
     },
     {
      "text": {
       "en": "Difficult to tell",
       "ta": "Difficult to tell"
      },
      "whyWrong": {
       "en": "The rule is definite",
       "ta": "The rule is definite"
      }
     }
    ],
    "correctText": {
     "en": "Positive probabilities",
     "ta": "Positive probabilities"
    },
    "explanation": {
     "en": "Probability is never negative.",
     "ta": "Probability is never negative."
    },
    "fixed": true
   },
   {
    "id": "bm6-16",
    "q": {
     "en": "f(x) = 2x, 0 ≤ x ≤ 1 is a",
     "ta": "f(x) = 2x, 0 ≤ x ≤ 1 is a"
    },
    "options": [
     {
      "text": {
       "en": "Probability distribution",
       "ta": "Probability distribution"
      },
      "whyWrong": {
       "en": "Used for listed probabilities",
       "ta": "Used for listed probabilities"
      }
     },
     {
      "text": {
       "en": "Probability density function",
       "ta": "Probability density function"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Distribution function",
       "ta": "Distribution function"
      },
      "whyWrong": {
       "en": "F(x) here would be x²",
       "ta": "F(x) here would be x²"
      }
     },
     {
      "text": {
       "en": "Continuous random variable",
       "ta": "Continuous random variable"
      },
      "whyWrong": {
       "en": "f is a function, not the variable",
       "ta": "f is a function, not the variable"
      }
     }
    ],
    "correctText": {
     "en": "Probability density function",
     "ta": "Probability density function"
    },
    "explanation": {
     "en": "f ≥ 0 and ∫₀¹2x dx = 1.",
     "ta": "f ≥ 0 and ∫₀¹2x dx = 1."
    },
    "fixed": true
   },
   {
    "id": "bm6-17",
    "q": {
     "en": "∫₋∞^∞ f(x) dx is always",
     "ta": "∫₋∞^∞ f(x) dx is always"
    },
    "options": [
     {
      "text": {
       "en": "Zero",
       "ta": "Zero"
      },
      "whyWrong": {
       "en": "0 is P(X = c)",
       "ta": "0 is P(X = c)"
      }
     },
     {
      "text": {
       "en": "One",
       "ta": "One"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "E(X)",
       "ta": "E(X)"
      },
      "whyWrong": {
       "en": "E(X) = ∫x f(x) dx",
       "ta": "E(X) = ∫x f(x) dx"
      }
     },
     {
      "text": {
       "en": "f(x) + 1",
       "ta": "f(x) + 1"
      },
      "whyWrong": {
       "en": "Not a property of densities",
       "ta": "Not a property of densities"
      }
     }
    ],
    "correctText": {
     "en": "One",
     "ta": "One"
    },
    "explanation": {
     "en": "Total probability is 1.",
     "ta": "Total probability is 1."
    },
    "fixed": true
   },
   {
    "id": "bm6-18",
    "q": {
     "en": "A list of all outcomes with their probabilities is",
     "ta": "A list of all outcomes with their probabilities is"
    },
    "options": [
     {
      "text": {
       "en": "Probability distribution",
       "ta": "Probability distribution"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Probability density function",
       "ta": "Probability density function"
      },
      "whyWrong": {
       "en": "For continuous variables",
       "ta": "For continuous variables"
      }
     },
     {
      "text": {
       "en": "Attributes",
       "ta": "Attributes"
      },
      "whyWrong": {
       "en": "Qualities that cannot be measured",
       "ta": "Qualities that cannot be measured"
      }
     },
     {
      "text": {
       "en": "Distribution function",
       "ta": "Distribution function"
      },
      "whyWrong": {
       "en": "Gives cumulative probabilities",
       "ta": "Gives cumulative probabilities"
      }
     }
    ],
    "correctText": {
     "en": "Probability distribution",
     "ta": "Probability distribution"
    },
    "explanation": {
     "en": "This is a probability distribution.",
     "ta": "This is a probability distribution."
    },
    "fixed": true
   },
   {
    "id": "bm6-19",
    "q": {
     "en": "Which is NOT a random experiment?",
     "ta": "Which is NOT a random experiment?"
    },
    "options": [
     {
      "text": {
       "en": "Tossing a coin",
       "ta": "Tossing a coin"
      },
      "whyWrong": {
       "en": "Head or tail is uncertain",
       "ta": "Head or tail is uncertain"
      }
     },
     {
      "text": {
       "en": "Rolling a die",
       "ta": "Rolling a die"
      },
      "whyWrong": {
       "en": "The face shown is uncertain",
       "ta": "The face shown is uncertain"
      }
     },
     {
      "text": {
       "en": "Number of emergency admissions in an hour",
       "ta": "Number of emergency admissions in an hour"
      },
      "whyWrong": {
       "en": "The number is uncertain",
       "ta": "The number is uncertain"
      }
     },
     {
      "text": {
       "en": "All insurance claims received in a year",
       "ta": "All insurance claims received in a year"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "All insurance claims received in a year",
     "ta": "All insurance claims received in a year"
    },
    "explanation": {
     "en": "It is the complete recorded set.",
     "ta": "It is the complete recorded set."
    },
    "fixed": true
   },
   {
    "id": "bm6-20",
    "q": {
     "en": "Numerical values assigned to a sample space form a",
     "ta": "Numerical values assigned to a sample space form a"
    },
    "options": [
     {
      "text": {
       "en": "Random sample",
       "ta": "Random sample"
      },
      "whyWrong": {
       "en": "A subset chosen from a population",
       "ta": "A subset chosen from a population"
      }
     },
     {
      "text": {
       "en": "Random variable",
       "ta": "Random variable"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Random numbers",
       "ta": "Random numbers"
      },
      "whyWrong": {
       "en": "Digits used for sampling",
       "ta": "Digits used for sampling"
      }
     },
     {
      "text": {
       "en": "Random experiment",
       "ta": "Random experiment"
      },
      "whyWrong": {
       "en": "The process giving outcomes",
       "ta": "The process giving outcomes"
      }
     }
    ],
    "correctText": {
     "en": "Random variable",
     "ta": "Random variable"
    },
    "explanation": {
     "en": "A function from sample space to numbers.",
     "ta": "A function from sample space to numbers."
    },
    "fixed": true
   },
   {
    "id": "bm6-21",
    "q": {
     "en": "A variable with finite or countably infinite values is",
     "ta": "A variable with finite or countably infinite values is"
    },
    "options": [
     {
      "text": {
       "en": "Continuous",
       "ta": "Continuous"
      },
      "whyWrong": {
       "en": "Takes every value in an interval",
       "ta": "Takes every value in an interval"
      }
     },
     {
      "text": {
       "en": "Discrete",
       "ta": "Discrete"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Qualitative",
       "ta": "Qualitative"
      },
      "whyWrong": {
       "en": "Describes a quality, not a number",
       "ta": "Describes a quality, not a number"
      }
     },
     {
      "text": {
       "en": "None of them",
       "ta": "None of them"
      },
      "whyWrong": {
       "en": "A correct option is listed",
       "ta": "A correct option is listed"
      }
     }
    ],
    "correctText": {
     "en": "Discrete",
     "ta": "Discrete"
    },
    "explanation": {
     "en": "Countable values.",
     "ta": "Countable values."
    },
    "fixed": true
   },
   {
    "id": "bm6-22",
    "q": {
     "en": "x: −1, −2, 0, 1, 2; P: k, 2k, 3k, 4k, 5k. k =",
     "ta": "x: −1, −2, 0, 1, 2; P: k, 2k, 3k, 4k, 5k. k ="
    },
    "options": [
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "All probabilities would be 0",
       "ta": "All probabilities would be 0"
      }
     },
     {
      "text": {
       "en": "1/4",
       "ta": "1/4"
      },
      "whyWrong": {
       "en": "Sum would be 15/4",
       "ta": "Sum would be 15/4"
      }
     },
     {
      "text": {
       "en": "1/15",
       "ta": "1/15"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "Sum would be 15",
       "ta": "Sum would be 15"
      }
     }
    ],
    "correctText": {
     "en": "1/15",
     "ta": "1/15"
    },
    "explanation": {
     "en": "15k = 1.",
     "ta": "15k = 1."
    },
    "fixed": true
   },
   {
    "id": "bm6-23",
    "q": {
     "en": "p(x) = 1/10, x = 10: E(X) =",
     "ta": "p(x) = 1/10, x = 10: E(X) ="
    },
    "options": [
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "x p(x) is not 0",
       "ta": "x p(x) is not 0"
      }
     },
     {
      "text": {
       "en": "6/8",
       "ta": "6/8"
      },
      "whyWrong": {
       "en": "6/8 is not 10 × 1/10",
       "ta": "6/8 is not 10 × 1/10"
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "−1",
       "ta": "−1"
      },
      "whyWrong": {
       "en": "It cannot be negative here",
       "ta": "It cannot be negative here"
      }
     }
    ],
    "correctText": {
     "en": "1",
     "ta": "1"
    },
    "explanation": {
     "en": "10 × 1/10 = 1.",
     "ta": "10 × 1/10 = 1."
    },
    "fixed": true
   },
   {
    "id": "bm6-24",
    "q": {
     "en": "A discrete p(x) is always",
     "ta": "A discrete p(x) is always"
    },
    "options": [
     {
      "text": {
       "en": "Non-negative",
       "ta": "Non-negative"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Negative",
       "ta": "Negative"
      },
      "whyWrong": {
       "en": "Probability is never negative",
       "ta": "Probability is never negative"
      }
     },
     {
      "text": {
       "en": "One",
       "ta": "One"
      },
      "whyWrong": {
       "en": "1 is only for a certain event",
       "ta": "1 is only for a certain event"
      }
     },
     {
      "text": {
       "en": "Zero",
       "ta": "Zero"
      },
      "whyWrong": {
       "en": "0 is only for an impossible event",
       "ta": "0 is only for an impossible event"
      }
     }
    ],
    "correctText": {
     "en": "Non-negative",
     "ta": "Non-negative"
    },
    "explanation": {
     "en": "0 ≤ p(x) ≤ 1.",
     "ta": "0 ≤ p(x) ≤ 1."
    },
    "fixed": true
   },
   {
    "id": "bm6-25",
    "q": {
     "en": "The sum of all probabilities is",
     "ta": "The sum of all probabilities is"
    },
    "options": [
     {
      "text": {
       "en": "Zero",
       "ta": "Zero"
      },
      "whyWrong": {
       "en": "Something must occur",
       "ta": "Something must occur"
      }
     },
     {
      "text": {
       "en": "One",
       "ta": "One"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Minimum",
       "ta": "Minimum"
      },
      "whyWrong": {
       "en": "It is a fixed value",
       "ta": "It is a fixed value"
      }
     },
     {
      "text": {
       "en": "Maximum",
       "ta": "Maximum"
      },
      "whyWrong": {
       "en": "It is a fixed value",
       "ta": "It is a fixed value"
      }
     }
    ],
    "correctText": {
     "en": "One",
     "ta": "One"
    },
    "explanation": {
     "en": "Σp(x) = 1.",
     "ta": "Σp(x) = 1."
    },
    "fixed": true
   },
   {
    "id": "bm6-26",
    "q": {
     "en": "Expected value equals its",
     "ta": "Expected value equals its"
    },
    "options": [
     {
      "text": {
       "en": "Variance",
       "ta": "Variance"
      },
      "whyWrong": {
       "en": "Variance measures spread",
       "ta": "Variance measures spread"
      }
     },
     {
      "text": {
       "en": "Standard deviation",
       "ta": "Standard deviation"
      },
      "whyWrong": {
       "en": "Square root of variance",
       "ta": "Square root of variance"
      }
     },
     {
      "text": {
       "en": "Mean",
       "ta": "Mean"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Covariance",
       "ta": "Covariance"
      },
      "whyWrong": {
       "en": "Joint variation of two variables",
       "ta": "Joint variation of two variables"
      }
     }
    ],
    "correctText": {
     "en": "Mean",
     "ta": "Mean"
    },
    "explanation": {
     "en": "E(X) = mean.",
     "ta": "E(X) = mean."
    },
    "fixed": true
   },
   {
    "id": "bm6-27",
    "q": {
     "en": "A discrete p(x) lies between",
     "ta": "A discrete p(x) lies between"
    },
    "options": [
     {
      "text": {
       "en": "0 and ∞",
       "ta": "0 and ∞"
      },
      "whyWrong": {
       "en": "Cannot exceed 1",
       "ta": "Cannot exceed 1"
      }
     },
     {
      "text": {
       "en": "0 and 1",
       "ta": "0 and 1"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "−1 and +1",
       "ta": "−1 and +1"
      },
      "whyWrong": {
       "en": "Cannot be negative",
       "ta": "Cannot be negative"
      }
     },
     {
      "text": {
       "en": "−∞ and +∞",
       "ta": "−∞ and +∞"
      },
      "whyWrong": {
       "en": "Cannot be negative or exceed 1",
       "ta": "Cannot be negative or exceed 1"
      }
     }
    ],
    "correctText": {
     "en": "0 and 1",
     "ta": "0 and 1"
    },
    "explanation": {
     "en": "0 ≤ p(x) ≤ 1.",
     "ta": "0 ≤ p(x) ≤ 1."
    },
    "fixed": true
   },
   {
    "id": "bm6-28",
    "q": {
     "en": "p.d.f. p(x) cannot exceed",
     "ta": "p.d.f. p(x) cannot exceed"
    },
    "options": [
     {
      "text": {
       "en": "Zero",
       "ta": "Zero"
      },
      "whyWrong": {
       "en": "Density is often above 0",
       "ta": "Density is often above 0"
      }
     },
     {
      "text": {
       "en": "One",
       "ta": "One"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Mean",
       "ta": "Mean"
      },
      "whyWrong": {
       "en": "The mean is not a bound",
       "ta": "The mean is not a bound"
      }
     },
     {
      "text": {
       "en": "Infinity",
       "ta": "Infinity"
      },
      "whyWrong": {
       "en": "Not the textbook answer",
       "ta": "Not the textbook answer"
      }
     }
    ],
    "correctText": {
     "en": "One",
     "ta": "One"
    },
    "explanation": {
     "en": "Textbook answer. Strictly, a density can exceed 1.",
     "ta": "Textbook answer. Strictly, a density can exceed 1."
    },
    "fixed": true
   },
   {
    "id": "bm6-29",
    "q": {
     "en": "Height of persons is a",
     "ta": "Height of persons is a"
    },
    "options": [
     {
      "text": {
       "en": "Discrete random variable",
       "ta": "Discrete random variable"
      },
      "whyWrong": {
       "en": "Used for counts",
       "ta": "Used for counts"
      }
     },
     {
      "text": {
       "en": "Continuous random variable",
       "ta": "Continuous random variable"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Both (a) and (b)",
       "ta": "Both (a) and (b)"
      },
      "whyWrong": {
       "en": "It is only continuous",
       "ta": "It is only continuous"
      }
     },
     {
      "text": {
       "en": "Neither",
       "ta": "Neither"
      },
      "whyWrong": {
       "en": "It is continuous",
       "ta": "It is continuous"
      }
     }
    ],
    "correctText": {
     "en": "Continuous random variable",
     "ta": "Continuous random variable"
    },
    "explanation": {
     "en": "Height is measured.",
     "ta": "Height is measured."
    },
    "fixed": true
   },
   {
    "id": "bm6-30",
    "q": {
     "en": "Distribution function F(x) =",
     "ta": "Distribution function F(x) ="
    },
    "options": [
     {
      "text": {
       "en": "P(X = x)",
       "ta": "P(X = x)"
      },
      "whyWrong": {
       "en": "This is p(x)",
       "ta": "This is p(x)"
      }
     },
     {
      "text": {
       "en": "P(X ≤ x)",
       "ta": "P(X ≤ x)"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "P(X ≥ x)",
       "ta": "P(X ≥ x)"
      },
      "whyWrong": {
       "en": "Probability of x or more",
       "ta": "Probability of x or more"
      }
     },
     {
      "text": {
       "en": "All of these",
       "ta": "All of these"
      },
      "whyWrong": {
       "en": "Only P(X ≤ x) is correct",
       "ta": "Only P(X ≤ x) is correct"
      }
     }
    ],
    "correctText": {
     "en": "P(X ≤ x)",
     "ta": "P(X ≤ x)"
    },
    "explanation": {
     "en": "Cumulative probability.",
     "ta": "Cumulative probability."
    },
    "fixed": true
   }
  ]
 },
 {
  "num": 7,
  "en": "Probability Distributions",
  "ta": "Probability Distributions",
  "bookBack": [
   {
    "id": "bm7-1",
    "q": {
     "en": "Normal distribution was invented by",
     "ta": "Normal distribution was invented by"
    },
    "options": [
     {
      "text": {
       "en": "Laplace",
       "ta": "Laplace"
      },
      "whyWrong": {
       "en": "Laplace developed it later",
       "ta": "Laplace developed it later"
      }
     },
     {
      "text": {
       "en": "De-Moivre",
       "ta": "De-Moivre"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Gauss",
       "ta": "Gauss"
      },
      "whyWrong": {
       "en": "Gauss applied it to errors later",
       "ta": "Gauss applied it to errors later"
      }
     },
     {
      "text": {
       "en": "All of these",
       "ta": "All of these"
      },
      "whyWrong": {
       "en": "Only De-Moivre invented it",
       "ta": "Only De-Moivre invented it"
      }
     }
    ],
    "correctText": {
     "en": "De-Moivre",
     "ta": "De-Moivre"
    },
    "explanation": {
     "en": "De-Moivre derived it first (1733).",
     "ta": "De-Moivre derived it first (1733)."
    },
    "fixed": true
   },
   {
    "id": "bm7-2",
    "q": {
     "en": "X ",
     "ta": "X "
    },
    "options": [
     {
      "text": {
       "en": "(X−81)/9",
       "ta": "(X−81)/9"
      },
      "whyWrong": {
       "en": "81 is the variance, not the mean",
       "ta": "81 is the variance, not the mean"
      }
     },
     {
      "text": {
       "en": "(X−9)/81",
       "ta": "(X−9)/81"
      },
      "whyWrong": {
       "en": "Divide by σ = 9, not σ²",
       "ta": "Divide by σ = 9, not σ²"
      }
     },
     {
      "text": {
       "en": "(X−9)/9",
       "ta": "(X−9)/9"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "(9−X)/9",
       "ta": "(9−X)/9"
      },
      "whyWrong": {
       "en": "The sign is reversed",
       "ta": "The sign is reversed"
      }
     }
    ],
    "correctText": {
     "en": "(X−9)/9",
     "ta": "(X−9)/9"
    },
    "explanation": {
     "en": "Z = (X − μ)/σ, σ = 9.",
     "ta": "Z = (X − μ)/σ, σ = 9."
    },
    "fixed": true
   },
   {
    "id": "bm7-3",
    "q": {
     "en": "Area between Z = −3.0 and Z = −0.5",
     "ta": "Area between Z = −3.0 and Z = −0.5"
    },
    "options": [
     {
      "text": {
       "en": "0.4987",
       "ta": "0.4987"
      },
      "whyWrong": {
       "en": "Area from 0 to 3",
       "ta": "Area from 0 to 3"
      }
     },
     {
      "text": {
       "en": "0.1915",
       "ta": "0.1915"
      },
      "whyWrong": {
       "en": "Area from 0 to 0.5",
       "ta": "Area from 0 to 0.5"
      }
     },
     {
      "text": {
       "en": "0.3072",
       "ta": "0.3072"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "0.3098",
       "ta": "0.3098"
      },
      "whyWrong": {
       "en": "Calculation slip",
       "ta": "Calculation slip"
      }
     }
    ],
    "correctText": {
     "en": "0.3072",
     "ta": "0.3072"
    },
    "explanation": {
     "en": "0.4987 − 0.1915 = 0.3072.",
     "ta": "0.4987 − 0.1915 = 0.3072."
    },
    "fixed": true
   },
   {
    "id": "bm7-4",
    "q": {
     "en": "Normal density at its point of inflexion",
     "ta": "Normal density at its point of inflexion"
    },
    "options": [
     {
      "text": {
       "en": "(1/√(2π)) e^(1/2)",
       "ta": "(1/√(2π)) e^(1/2)"
      },
      "whyWrong": {
       "en": "Exponent sign wrong and σ missing",
       "ta": "Exponent sign wrong and σ missing"
      }
     },
     {
      "text": {
       "en": "(1/√(2π)) e^(−1/2)",
       "ta": "(1/√(2π)) e^(−1/2)"
      },
      "whyWrong": {
       "en": "This is only for σ = 1",
       "ta": "This is only for σ = 1"
      }
     },
     {
      "text": {
       "en": "(1/(σ√(2π))) e^(−1/2)",
       "ta": "(1/(σ√(2π))) e^(−1/2)"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "1/√(2π)",
       "ta": "1/√(2π)"
      },
      "whyWrong": {
       "en": "This is the peak of N(0,1)",
       "ta": "This is the peak of N(0,1)"
      }
     }
    ],
    "correctText": {
     "en": "(1/(σ√(2π))) e^(−1/2)",
     "ta": "(1/(σ√(2π))) e^(−1/2)"
    },
    "explanation": {
     "en": "Put x = μ ± σ.",
     "ta": "Put x = μ ± σ."
    },
    "fixed": true
   },
   {
    "id": "bm7-5",
    "q": {
     "en": "Mean equals variance in",
     "ta": "Mean equals variance in"
    },
    "options": [
     {
      "text": {
       "en": "Binomial",
       "ta": "Binomial"
      },
      "whyWrong": {
       "en": "Mean np > variance npq",
       "ta": "Mean np > variance npq"
      }
     },
     {
      "text": {
       "en": "Normal",
       "ta": "Normal"
      },
      "whyWrong": {
       "en": "μ and σ² are independent",
       "ta": "μ and σ² are independent"
      }
     },
     {
      "text": {
       "en": "Poisson",
       "ta": "Poisson"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "All of these",
       "ta": "All of these"
      },
      "whyWrong": {
       "en": "Only Poisson",
       "ta": "Only Poisson"
      }
     }
    ],
    "correctText": {
     "en": "Poisson",
     "ta": "Poisson"
    },
    "explanation": {
     "en": "Both equal λ.",
     "ta": "Both equal λ."
    },
    "fixed": true
   },
   {
    "id": "bm7-6",
    "q": {
     "en": "1% defective, 100 toys: P(3 defectives)",
     "ta": "1% defective, 100 toys: P(3 defectives)"
    },
    "options": [
     {
      "text": {
       "en": "0.0613",
       "ta": "0.0613"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "0.613",
       "ta": "0.613"
      },
      "whyWrong": {
       "en": "Decimal shifted by one place",
       "ta": "Decimal shifted by one place"
      }
     },
     {
      "text": {
       "en": "0.00613",
       "ta": "0.00613"
      },
      "whyWrong": {
       "en": "Decimal shifted by one place",
       "ta": "Decimal shifted by one place"
      }
     },
     {
      "text": {
       "en": "0.3913",
       "ta": "0.3913"
      },
      "whyWrong": {
       "en": "Not the Poisson value",
       "ta": "Not the Poisson value"
      }
     }
    ],
    "correctText": {
     "en": "0.0613",
     "ta": "0.0613"
    },
    "explanation": {
     "en": "λ = 1: e⁻¹/3! = 0.0613.",
     "ta": "λ = 1: e⁻¹/3! = 0.0613."
    },
    "fixed": true
   },
   {
    "id": "bm7-7",
    "q": {
     "en": "Parameters of f(x) = (1/√(72π)) e^(−(x−10)²/72)",
     "ta": "Parameters of f(x) = (1/√(72π)) e^(−(x−10)²/72)"
    },
    "options": [
     {
      "text": {
       "en": "(10, 6)",
       "ta": "(10, 6)"
      },
      "whyWrong": {
       "en": "6 is σ, but parameters are (μ, σ²)",
       "ta": "6 is σ, but parameters are (μ, σ²)"
      }
     },
     {
      "text": {
       "en": "(10, 36)",
       "ta": "(10, 36)"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "(6, 10)",
       "ta": "(6, 10)"
      },
      "whyWrong": {
       "en": "Mean is 10, not 6",
       "ta": "Mean is 10, not 6"
      }
     },
     {
      "text": {
       "en": "(36, 10)",
       "ta": "(36, 10)"
      },
      "whyWrong": {
       "en": "The order is reversed",
       "ta": "The order is reversed"
      }
     }
    ],
    "correctText": {
     "en": "(10, 36)",
     "ta": "(10, 36)"
    },
    "explanation": {
     "en": "μ = 10, 2σ² = 72, σ² = 36.",
     "ta": "μ = 10, 2σ² = 72, σ² = 36."
    },
    "fixed": true
   },
   {
    "id": "bm7-8",
    "q": {
     "en": "2% defective, box of 50: P(at most 2)",
     "ta": "2% defective, box of 50: P(at most 2)"
    },
    "options": [
     {
      "text": {
       "en": "2.5e⁻¹",
       "ta": "2.5e⁻¹"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "e⁻¹",
       "ta": "e⁻¹"
      },
      "whyWrong": {
       "en": "e⁻¹ is P(X = 0)",
       "ta": "e⁻¹ is P(X = 0)"
      }
     },
     {
      "text": {
       "en": "2e⁻¹",
       "ta": "2e⁻¹"
      },
      "whyWrong": {
       "en": "2e⁻¹ is P(X ≤ 1)",
       "ta": "2e⁻¹ is P(X ≤ 1)"
      }
     },
     {
      "text": {
       "en": "None of these",
       "ta": "None of these"
      },
      "whyWrong": {
       "en": "A correct option is listed",
       "ta": "A correct option is listed"
      }
     }
    ],
    "correctText": {
     "en": "2.5e⁻¹",
     "ta": "2.5e⁻¹"
    },
    "explanation": {
     "en": "e⁻¹(1 + 1 + 1/2).",
     "ta": "e⁻¹(1 + 1 + 1/2)."
    },
    "fixed": true
   },
   {
    "id": "bm7-9",
    "q": {
     "en": "Succeeds twice as often as it fails. P(at least 4 successes in 6)",
     "ta": "Succeeds twice as often as it fails. P(at least 4 successes in 6)"
    },
    "options": [
     {
      "text": {
       "en": "240/729",
       "ta": "240/729"
      },
      "whyWrong": {
       "en": "This is P(X = 4) only",
       "ta": "This is P(X = 4) only"
      }
     },
     {
      "text": {
       "en": "489/729",
       "ta": "489/729"
      },
      "whyWrong": {
       "en": "Addition slip",
       "ta": "Addition slip"
      }
     },
     {
      "text": {
       "en": "496/729",
       "ta": "496/729"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "251/729",
       "ta": "251/729"
      },
      "whyWrong": {
       "en": "Not the required sum",
       "ta": "Not the required sum"
      }
     }
    ],
    "correctText": {
     "en": "496/729",
     "ta": "496/729"
    },
    "explanation": {
     "en": "p = 2/3: (240+192+64)/729.",
     "ta": "p = 2/3: (240+192+64)/729."
    },
    "fixed": true
   },
   {
    "id": "bm7-10",
    "q": {
     "en": "Binomial mean 4, variance 4/3: P(X ≥ 5)",
     "ta": "Binomial mean 4, variance 4/3: P(X ≥ 5)"
    },
    "options": [
     {
      "text": {
       "en": "(2/3)⁶",
       "ta": "(2/3)⁶"
      },
      "whyWrong": {
       "en": "This is P(X = 6) only",
       "ta": "This is P(X = 6) only"
      }
     },
     {
      "text": {
       "en": "(2/3)⁵(1/3)",
       "ta": "(2/3)⁵(1/3)"
      },
      "whyWrong": {
       "en": "The coefficient 6 is missing",
       "ta": "The coefficient 6 is missing"
      }
     },
     {
      "text": {
       "en": "(1/3)⁶",
       "ta": "(1/3)⁶"
      },
      "whyWrong": {
       "en": "This is P(X = 0)",
       "ta": "This is P(X = 0)"
      }
     },
     {
      "text": {
       "en": "4(2/3)⁶",
       "ta": "4(2/3)⁶"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "4(2/3)⁶",
     "ta": "4(2/3)⁶"
    },
    "explanation": {
     "en": "n = 6, p = 2/3: 256/729.",
     "ta": "n = 6, p = 2/3: 256/729."
    },
    "fixed": true
   },
   {
    "id": "bm7-11",
    "q": {
     "en": "Failure 40%: P(at least 4 of 6 pass)",
     "ta": "Failure 40%: P(at least 4 of 6 pass)"
    },
    "options": [
     {
      "text": {
       "en": "0.5443",
       "ta": "0.5443"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "0.4543",
       "ta": "0.4543"
      },
      "whyWrong": {
       "en": "This is near P(X ≤ 3)",
       "ta": "This is near P(X ≤ 3)"
      }
     },
     {
      "text": {
       "en": "0.5543",
       "ta": "0.5543"
      },
      "whyWrong": {
       "en": "Digit error",
       "ta": "Digit error"
      }
     },
     {
      "text": {
       "en": "0.4573",
       "ta": "0.4573"
      },
      "whyWrong": {
       "en": "Not the required sum",
       "ta": "Not the required sum"
      }
     }
    ],
    "correctText": {
     "en": "0.5443",
     "ta": "0.5443"
    },
    "explanation": {
     "en": "p = 0.6, sum P(4), P(5), P(6).",
     "ta": "p = 0.6, sum P(4), P(5), P(6)."
    },
    "fixed": true
   },
   {
    "id": "bm7-12",
    "q": {
     "en": "40% carry no luggage, 15 seats: mean",
     "ta": "40% carry no luggage, 15 seats: mean"
    },
    "options": [
     {
      "text": {
       "en": "6.00",
       "ta": "6.00"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "6.45",
       "ta": "6.45"
      },
      "whyWrong": {
       "en": "Not equal to np",
       "ta": "Not equal to np"
      }
     },
     {
      "text": {
       "en": "7.20",
       "ta": "7.20"
      },
      "whyWrong": {
       "en": "Not equal to np",
       "ta": "Not equal to np"
      }
     },
     {
      "text": {
       "en": "7.50",
       "ta": "7.50"
      },
      "whyWrong": {
       "en": "7.5 uses p = 0.5",
       "ta": "7.5 uses p = 0.5"
      }
     }
    ],
    "correctText": {
     "en": "6.00",
     "ta": "6.00"
    },
    "explanation": {
     "en": "np = 15 × 0.4 = 6.",
     "ta": "np = 15 × 0.4 = 6."
    },
    "fixed": true
   },
   {
    "id": "bm7-13",
    "q": {
     "en": "True about the normal curve",
     "ta": "True about the normal curve"
    },
    "options": [
     {
      "text": {
       "en": "Symmetric and bell shaped",
       "ta": "Symmetric and bell shaped"
      },
      "whyWrong": {
       "en": "True, but not the only one",
       "ta": "True, but not the only one"
      }
     },
     {
      "text": {
       "en": "Asymptotic to the axis",
       "ta": "Asymptotic to the axis"
      },
      "whyWrong": {
       "en": "True, but not the only one",
       "ta": "True, but not the only one"
      }
     },
     {
      "text": {
       "en": "Mean = median = mode",
       "ta": "Mean = median = mode"
      },
      "whyWrong": {
       "en": "True, but not the only one",
       "ta": "True, but not the only one"
      }
     },
     {
      "text": {
       "en": "All of these",
       "ta": "All of these"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "All of these",
     "ta": "All of these"
    },
    "explanation": {
     "en": "All three are properties.",
     "ta": "All three are properties."
    },
    "fixed": true
   },
   {
    "id": "bm7-14",
    "q": {
     "en": "X normal, μ = 70, σ = 10: P(72 < X < 84)",
     "ta": "X normal, μ = 70, σ = 10: P(72 < X < 84)"
    },
    "options": [
     {
      "text": {
       "en": "0.683",
       "ta": "0.683"
      },
      "whyWrong": {
       "en": "Area within ±1σ",
       "ta": "Area within ±1σ"
      }
     },
     {
      "text": {
       "en": "0.954",
       "ta": "0.954"
      },
      "whyWrong": {
       "en": "Area within ±2σ",
       "ta": "Area within ±2σ"
      }
     },
     {
      "text": {
       "en": "0.271",
       "ta": "0.271"
      },
      "whyWrong": {
       "en": "Not this interval",
       "ta": "Not this interval"
      }
     },
     {
      "text": {
       "en": "0.340",
       "ta": "0.340"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "0.340",
     "ta": "0.340"
    },
    "explanation": {
     "en": "0.4192 − 0.0793 = 0.340.",
     "ta": "0.4192 − 0.0793 = 0.340."
    },
    "fixed": true
   },
   {
    "id": "bm7-15",
    "q": {
     "en": "Salary μ = 1,80,000, σ = 10,000: P(1,65,000 to 1,75,000)",
     "ta": "Salary μ = 1,80,000, σ = 10,000: P(1,65,000 to 1,75,000)"
    },
    "options": [
     {
      "text": {
       "en": "0.819",
       "ta": "0.819"
      },
      "whyWrong": {
       "en": "Too large for this strip",
       "ta": "Too large for this strip"
      }
     },
     {
      "text": {
       "en": "0.242",
       "ta": "0.242"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "0.286",
       "ta": "0.286"
      },
      "whyWrong": {
       "en": "Not the table difference",
       "ta": "Not the table difference"
      }
     },
     {
      "text": {
       "en": "0.533",
       "ta": "0.533"
      },
      "whyWrong": {
       "en": "Not the table difference",
       "ta": "Not the table difference"
      }
     }
    ],
    "correctText": {
     "en": "0.242",
     "ta": "0.242"
    },
    "explanation": {
     "en": "0.4332 − 0.1915 = 0.242.",
     "ta": "0.4332 − 0.1915 = 0.242."
    },
    "fixed": true
   },
   {
    "id": "bm7-16",
    "q": {
     "en": "Heights μ = 172, variance 25: P(165 to 181)",
     "ta": "Heights μ = 172, variance 25: P(165 to 181)"
    },
    "options": [
     {
      "text": {
       "en": "0.954",
       "ta": "0.954"
      },
      "whyWrong": {
       "en": "Area within ±2σ",
       "ta": "Area within ±2σ"
      }
     },
     {
      "text": {
       "en": "0.601",
       "ta": "0.601"
      },
      "whyWrong": {
       "en": "Not this interval",
       "ta": "Not this interval"
      }
     },
     {
      "text": {
       "en": "0.718",
       "ta": "0.718"
      },
      "whyWrong": {
       "en": "Not this interval",
       "ta": "Not this interval"
      }
     },
     {
      "text": {
       "en": "0.883",
       "ta": "0.883"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "0.883",
     "ta": "0.883"
    },
    "explanation": {
     "en": "0.4192 + 0.4641 = 0.883.",
     "ta": "0.4192 + 0.4641 = 0.883."
    },
    "fixed": true
   },
   {
    "id": "bm7-17",
    "q": {
     "en": "Calls μ = 240 s, σ = 40 s: P(less than 180 s)",
     "ta": "Calls μ = 240 s, σ = 40 s: P(less than 180 s)"
    },
    "options": [
     {
      "text": {
       "en": "0.214",
       "ta": "0.214"
      },
      "whyWrong": {
       "en": "Not the tail beyond 1.5σ",
       "ta": "Not the tail beyond 1.5σ"
      }
     },
     {
      "text": {
       "en": "0.094",
       "ta": "0.094"
      },
      "whyWrong": {
       "en": "Not the tail beyond 1.5σ",
       "ta": "Not the tail beyond 1.5σ"
      }
     },
     {
      "text": {
       "en": "0.933",
       "ta": "0.933"
      },
      "whyWrong": {
       "en": "0.933 is P(X > 180)",
       "ta": "0.933 is P(X > 180)"
      }
     },
     {
      "text": {
       "en": "0.067",
       "ta": "0.067"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "0.067",
     "ta": "0.067"
    },
    "explanation": {
     "en": "z = −1.5: 0.5 − 0.4332.",
     "ta": "z = −1.5: 0.5 − 0.4332."
    },
    "fixed": true
   },
   {
    "id": "bm7-18",
    "q": {
     "en": "21% subscribe: P(all 4 homes)",
     "ta": "21% subscribe: P(all 4 homes)"
    },
    "options": [
     {
      "text": {
       "en": "0.2100",
       "ta": "0.2100"
      },
      "whyWrong": {
       "en": "This is for one home",
       "ta": "This is for one home"
      }
     },
     {
      "text": {
       "en": "0.5000",
       "ta": "0.5000"
      },
      "whyWrong": {
       "en": "No even-chance condition here",
       "ta": "No even-chance condition here"
      }
     },
     {
      "text": {
       "en": "0.8791",
       "ta": "0.8791"
      },
      "whyWrong": {
       "en": "Far too large",
       "ta": "Far too large"
      }
     },
     {
      "text": {
       "en": "0.0019",
       "ta": "0.0019"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "0.0019",
     "ta": "0.0019"
    },
    "explanation": {
     "en": "0.21⁴ = 0.0019.",
     "ta": "0.21⁴ = 0.0019."
    },
    "fixed": true
   },
   {
    "id": "bm7-19",
    "q": {
     "en": "P(Z > 2.18) + P(Z < −1.75)",
     "ta": "P(Z > 2.18) + P(Z < −1.75)"
    },
    "options": [
     {
      "text": {
       "en": "0.4854",
       "ta": "0.4854"
      },
      "whyWrong": {
       "en": "Area from 0 to 2.18",
       "ta": "Area from 0 to 2.18"
      }
     },
     {
      "text": {
       "en": "0.4599",
       "ta": "0.4599"
      },
      "whyWrong": {
       "en": "Area from 0 to 1.75",
       "ta": "Area from 0 to 1.75"
      }
     },
     {
      "text": {
       "en": "0.0146",
       "ta": "0.0146"
      },
      "whyWrong": {
       "en": "Right tail only",
       "ta": "Right tail only"
      }
     },
     {
      "text": {
       "en": "0.0547",
       "ta": "0.0547"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "0.0547",
     "ta": "0.0547"
    },
    "explanation": {
     "en": "0.0146 + 0.0401.",
     "ta": "0.0146 + 0.0401."
    },
    "fixed": true
   },
   {
    "id": "bm7-20",
    "q": {
     "en": "Printers μ = 1500, σ = 200: P(fail before 1000)",
     "ta": "Printers μ = 1500, σ = 200: P(fail before 1000)"
    },
    "options": [
     {
      "text": {
       "en": "0.0062",
       "ta": "0.0062"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "0.0668",
       "ta": "0.0668"
      },
      "whyWrong": {
       "en": "Tail for z = −1.5",
       "ta": "Tail for z = −1.5"
      }
     },
     {
      "text": {
       "en": "0.8413",
       "ta": "0.8413"
      },
      "whyWrong": {
       "en": "P(Z < 1)",
       "ta": "P(Z < 1)"
      }
     },
     {
      "text": {
       "en": "0.0228",
       "ta": "0.0228"
      },
      "whyWrong": {
       "en": "Tail for z = −2",
       "ta": "Tail for z = −2"
      }
     }
    ],
    "correctText": {
     "en": "0.0062",
     "ta": "0.0062"
    },
    "explanation": {
     "en": "z = −2.5.",
     "ta": "z = −2.5."
    },
    "fixed": true
   },
   {
    "id": "bm7-21",
    "q": {
     "en": "Birth weight μ = 3.2, σ = 1.1: P(< 2 kg)",
     "ta": "Birth weight μ = 3.2, σ = 1.1: P(< 2 kg)"
    },
    "options": [
     {
      "text": {
       "en": "0.138",
       "ta": "0.138"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "0.428",
       "ta": "0.428"
      },
      "whyWrong": {
       "en": "Not the left tail at −1.09",
       "ta": "Not the left tail at −1.09"
      }
     },
     {
      "text": {
       "en": "0.766",
       "ta": "0.766"
      },
      "whyWrong": {
       "en": "Not the left tail at −1.09",
       "ta": "Not the left tail at −1.09"
      }
     },
     {
      "text": {
       "en": "0.262",
       "ta": "0.262"
      },
      "whyWrong": {
       "en": "Not the left tail at −1.09",
       "ta": "Not the left tail at −1.09"
      }
     }
    ],
    "correctText": {
     "en": "0.138",
     "ta": "0.138"
    },
    "explanation": {
     "en": "z = −1.09: 0.138.",
     "ta": "z = −1.09: 0.138."
    },
    "fixed": true
   },
   {
    "id": "bm7-22",
    "q": {
     "en": "Card spend μ = 1295, σ = 750: P(> 1500)",
     "ta": "Card spend μ = 1295, σ = 750: P(> 1500)"
    },
    "options": [
     {
      "text": {
       "en": "0.487",
       "ta": "0.487"
      },
      "whyWrong": {
       "en": "Too close to half",
       "ta": "Too close to half"
      }
     },
     {
      "text": {
       "en": "0.392",
       "ta": "0.392"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "0.500",
       "ta": "0.500"
      },
      "whyWrong": {
       "en": "0.5 is P(X > mean)",
       "ta": "0.5 is P(X > mean)"
      }
     },
     {
      "text": {
       "en": "0.791",
       "ta": "0.791"
      },
      "whyWrong": {
       "en": "More than half is impossible here",
       "ta": "More than half is impossible here"
      }
     }
    ],
    "correctText": {
     "en": "0.392",
     "ta": "0.392"
    },
    "explanation": {
     "en": "z = 0.27: about 0.39.",
     "ta": "z = 0.27: about 0.39."
    },
    "fixed": true
   },
   {
    "id": "bm7-23",
    "q": {
     "en": "Area right of z is 0.8413: z =",
     "ta": "Area right of z is 0.8413: z ="
    },
    "options": [
     {
      "text": {
       "en": "1.00",
       "ta": "1.00"
      },
      "whyWrong": {
       "en": "z = 1 gives 0.1587",
       "ta": "z = 1 gives 0.1587"
      }
     },
     {
      "text": {
       "en": "−1.00",
       "ta": "−1.00"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "0.00",
       "ta": "0.00"
      },
      "whyWrong": {
       "en": "z = 0 gives 0.5",
       "ta": "z = 0 gives 0.5"
      }
     },
     {
      "text": {
       "en": "−0.41",
       "ta": "−0.41"
      },
      "whyWrong": {
       "en": "z = −0.41 gives about 0.66",
       "ta": "z = −0.41 gives about 0.66"
      }
     }
    ],
    "correctText": {
     "en": "−1.00",
     "ta": "−1.00"
    },
    "explanation": {
     "en": "0.5 + 0.3413.",
     "ta": "0.5 + 0.3413."
    },
    "fixed": true
   },
   {
    "id": "bm7-24",
    "q": {
     "en": "Area left of z is 0.0793: z =",
     "ta": "Area left of z is 0.0793: z ="
    },
    "options": [
     {
      "text": {
       "en": "−1.41",
       "ta": "−1.41"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "1.41",
       "ta": "1.41"
      },
      "whyWrong": {
       "en": "z = 1.41 gives 0.9207",
       "ta": "z = 1.41 gives 0.9207"
      }
     },
     {
      "text": {
       "en": "−2.25",
       "ta": "−2.25"
      },
      "whyWrong": {
       "en": "z = −2.25 gives 0.0122",
       "ta": "z = −2.25 gives 0.0122"
      }
     },
     {
      "text": {
       "en": "2.25",
       "ta": "2.25"
      },
      "whyWrong": {
       "en": "z = 2.25 gives 0.9878",
       "ta": "z = 2.25 gives 0.9878"
      }
     }
    ],
    "correctText": {
     "en": "−1.41",
     "ta": "−1.41"
    },
    "explanation": {
     "en": "0.5 − 0.0793 = 0.4207.",
     "ta": "0.5 − 0.0793 = 0.4207."
    },
    "fixed": true
   },
   {
    "id": "bm7-25",
    "q": {
     "en": "P(Z > z) = 0.8508: z =",
     "ta": "P(Z > z) = 0.8508: z ="
    },
    "options": [
     {
      "text": {
       "en": "−0.48",
       "ta": "−0.48"
      },
      "whyWrong": {
       "en": "Gives about 0.68",
       "ta": "Gives about 0.68"
      }
     },
     {
      "text": {
       "en": "0.48",
       "ta": "0.48"
      },
      "whyWrong": {
       "en": "Gives about 0.32",
       "ta": "Gives about 0.32"
      }
     },
     {
      "text": {
       "en": "−1.04",
       "ta": "−1.04"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "1.04",
       "ta": "1.04"
      },
      "whyWrong": {
       "en": "Gives 0.1492",
       "ta": "Gives 0.1492"
      }
     }
    ],
    "correctText": {
     "en": "−1.04",
     "ta": "−1.04"
    },
    "explanation": {
     "en": "Area 0.3508 gives z = −1.04.",
     "ta": "Area 0.3508 gives z = −1.04."
    },
    "fixed": true
   },
   {
    "id": "bm7-26",
    "q": {
     "en": "P(Z > z) = 0.5832: z =",
     "ta": "P(Z > z) = 0.5832: z ="
    },
    "options": [
     {
      "text": {
       "en": "−0.48",
       "ta": "−0.48"
      },
      "whyWrong": {
       "en": "Gives about 0.68",
       "ta": "Gives about 0.68"
      }
     },
     {
      "text": {
       "en": "0.48",
       "ta": "0.48"
      },
      "whyWrong": {
       "en": "Gives about 0.32",
       "ta": "Gives about 0.32"
      }
     },
     {
      "text": {
       "en": "1.04",
       "ta": "1.04"
      },
      "whyWrong": {
       "en": "Gives 0.1492",
       "ta": "Gives 0.1492"
      }
     },
     {
      "text": {
       "en": "−0.21",
       "ta": "−0.21"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "−0.21",
     "ta": "−0.21"
    },
    "explanation": {
     "en": "Area 0.0832 gives z = −0.21.",
     "ta": "Area 0.0832 gives z = −0.21."
    },
    "fixed": true
   },
   {
    "id": "bm7-27",
    "q": {
     "en": "Success twice failure: P(no success in 4)",
     "ta": "Success twice failure: P(no success in 4)"
    },
    "options": [
     {
      "text": {
       "en": "16/81",
       "ta": "16/81"
      },
      "whyWrong": {
       "en": "This is P(all successes)",
       "ta": "This is P(all successes)"
      }
     },
     {
      "text": {
       "en": "1/16",
       "ta": "1/16"
      },
      "whyWrong": {
       "en": "This assumes p = 1/2",
       "ta": "This assumes p = 1/2"
      }
     },
     {
      "text": {
       "en": "2/27",
       "ta": "2/27"
      },
      "whyWrong": {
       "en": "Not (1/3)⁴",
       "ta": "Not (1/3)⁴"
      }
     },
     {
      "text": {
       "en": "1/81",
       "ta": "1/81"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "1/81",
     "ta": "1/81"
    },
    "explanation": {
     "en": "(1/3)⁴ = 1/81.",
     "ta": "(1/3)⁴ = 1/81."
    },
    "fixed": true
   }
  ]
 },
 {
  "num": 8,
  "en": "Sampling Techniques and Statistical Inference",
  "ta": "Sampling Techniques and Statistical Inference",
  "bookBack": [
   {
    "id": "bm8-1",
    "q": {
     "en": "A ___ may be finite or infinite according to its number of items",
     "ta": "A ___ may be finite or infinite according to its number of items"
    },
    "options": [
     {
      "text": {
       "en": "Population",
       "ta": "Population"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Census",
       "ta": "Census"
      },
      "whyWrong": {
       "en": "Census is studying every unit",
       "ta": "Census is studying every unit"
      }
     },
     {
      "text": {
       "en": "Parameter",
       "ta": "Parameter"
      },
      "whyWrong": {
       "en": "Parameter is a measure of a population",
       "ta": "Parameter is a measure of a population"
      }
     },
     {
      "text": {
       "en": "None of these",
       "ta": "None of these"
      },
      "whyWrong": {
       "en": "A correct option is listed",
       "ta": "A correct option is listed"
      }
     }
    ],
    "correctText": {
     "en": "Population",
     "ta": "Population"
    },
    "explanation": {
     "en": "A population can be either.",
     "ta": "A population can be either."
    },
    "fixed": true
   },
   {
    "id": "bm8-2",
    "q": {
     "en": "A ___ of individuals in a population is a sample",
     "ta": "A ___ of individuals in a population is a sample"
    },
    "options": [
     {
      "text": {
       "en": "Infinite set",
       "ta": "Infinite set"
      },
      "whyWrong": {
       "en": "A sample cannot be infinite",
       "ta": "A sample cannot be infinite"
      }
     },
     {
      "text": {
       "en": "Finite subset",
       "ta": "Finite subset"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Finite set",
       "ta": "Finite set"
      },
      "whyWrong": {
       "en": "It must be a part of the population",
       "ta": "It must be a part of the population"
      }
     },
     {
      "text": {
       "en": "Entire set",
       "ta": "Entire set"
      },
      "whyWrong": {
       "en": "The entire set is the population",
       "ta": "The entire set is the population"
      }
     }
    ],
    "correctText": {
     "en": "Finite subset",
     "ta": "Finite subset"
    },
    "explanation": {
     "en": "A sample is a finite subset.",
     "ta": "A sample is a finite subset."
    },
    "fixed": true
   },
   {
    "id": "bm8-3",
    "q": {
     "en": "A finite subset of a population is called",
     "ta": "A finite subset of a population is called"
    },
    "options": [
     {
      "text": {
       "en": "A sample",
       "ta": "A sample"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "A population",
       "ta": "A population"
      },
      "whyWrong": {
       "en": "The whole group",
       "ta": "The whole group"
      }
     },
     {
      "text": {
       "en": "Universe",
       "ta": "Universe"
      },
      "whyWrong": {
       "en": "Another name for population",
       "ta": "Another name for population"
      }
     },
     {
      "text": {
       "en": "Census",
       "ta": "Census"
      },
      "whyWrong": {
       "en": "Study of all units",
       "ta": "Study of all units"
      }
     }
    ],
    "correctText": {
     "en": "A sample",
     "ta": "A sample"
    },
    "explanation": {
     "en": "This is a sample.",
     "ta": "This is a sample."
    },
    "fixed": true
   },
   {
    "id": "bm8-4",
    "q": {
     "en": "A measure computed from sample data is a",
     "ta": "A measure computed from sample data is a"
    },
    "options": [
     {
      "text": {
       "en": "Parameter",
       "ta": "Parameter"
      },
      "whyWrong": {
       "en": "Parameter comes from the population",
       "ta": "Parameter comes from the population"
      }
     },
     {
      "text": {
       "en": "Statistic",
       "ta": "Statistic"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Infinite measure",
       "ta": "Infinite measure"
      },
      "whyWrong": {
       "en": "Not a sampling term",
       "ta": "Not a sampling term"
      }
     },
     {
      "text": {
       "en": "Uncountable measure",
       "ta": "Uncountable measure"
      },
      "whyWrong": {
       "en": "Not a sampling term",
       "ta": "Not a sampling term"
      }
     }
    ],
    "correctText": {
     "en": "Statistic",
     "ta": "Statistic"
    },
    "explanation": {
     "en": "Sample measure = statistic.",
     "ta": "Sample measure = statistic."
    },
    "fixed": true
   },
   {
    "id": "bm8-5",
    "q": {
     "en": "Every item has an equal known chance of selection in a",
     "ta": "Every item has an equal known chance of selection in a"
    },
    "options": [
     {
      "text": {
       "en": "Parameter",
       "ta": "Parameter"
      },
      "whyWrong": {
       "en": "A population measure",
       "ta": "A population measure"
      }
     },
     {
      "text": {
       "en": "Random sample",
       "ta": "Random sample"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Statistic",
       "ta": "Statistic"
      },
      "whyWrong": {
       "en": "A sample measure",
       "ta": "A sample measure"
      }
     },
     {
      "text": {
       "en": "Entire data",
       "ta": "Entire data"
      },
      "whyWrong": {
       "en": "No selection is involved",
       "ta": "No selection is involved"
      }
     }
    ],
    "correctText": {
     "en": "Random sample",
     "ta": "Random sample"
    },
    "explanation": {
     "en": "This is random sampling.",
     "ta": "This is random sampling."
    },
    "fixed": true
   },
   {
    "id": "bm8-6",
    "q": {
     "en": "“A random sample gives every item an equal chance.” This definition is by",
     "ta": "“A random sample gives every item an equal chance.” This definition is by"
    },
    "options": [
     {
      "text": {
       "en": "Harper",
       "ta": "Harper"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Fisher",
       "ta": "Fisher"
      },
      "whyWrong": {
       "en": "Fisher is known for ANOVA",
       "ta": "Fisher is known for ANOVA"
      }
     },
     {
      "text": {
       "en": "Karl Pearson",
       "ta": "Karl Pearson"
      },
      "whyWrong": {
       "en": "Karl Pearson is known for correlation and chi-square",
       "ta": "Karl Pearson is known for correlation and chi-square"
      }
     },
     {
      "text": {
       "en": "Dr. Yates",
       "ta": "Dr. Yates"
      },
      "whyWrong": {
       "en": "Yates is known for Yates’ correction",
       "ta": "Yates is known for Yates’ correction"
      }
     }
    ],
    "correctText": {
     "en": "Harper",
     "ta": "Harper"
    },
    "explanation": {
     "en": "Harper’s definition.",
     "ta": "Harper’s definition."
    },
    "fixed": true
   },
   {
    "id": "bm8-7",
    "q": {
     "en": "Which is probability sampling?",
     "ta": "Which is probability sampling?"
    },
    "options": [
     {
      "text": {
       "en": "Purposive sampling",
       "ta": "Purposive sampling"
      },
      "whyWrong": {
       "en": "Chosen for a purpose",
       "ta": "Chosen for a purpose"
      }
     },
     {
      "text": {
       "en": "Judgment sampling",
       "ta": "Judgment sampling"
      },
      "whyWrong": {
       "en": "Chosen by judgment",
       "ta": "Chosen by judgment"
      }
     },
     {
      "text": {
       "en": "Simple random sampling",
       "ta": "Simple random sampling"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Convenience sampling",
       "ta": "Convenience sampling"
      },
      "whyWrong": {
       "en": "Chosen by ease",
       "ta": "Chosen by ease"
      }
     }
    ],
    "correctText": {
     "en": "Simple random sampling",
     "ta": "Simple random sampling"
    },
    "explanation": {
     "en": "Each unit has a known chance.",
     "ta": "Each unit has a known chance."
    },
    "fixed": true
   },
   {
    "id": "bm8-8",
    "q": {
     "en": "Probability of drawing any unit at the first draw (N units)",
     "ta": "Probability of drawing any unit at the first draw (N units)"
    },
    "options": [
     {
      "text": {
       "en": "n/N",
       "ta": "n/N"
      },
      "whyWrong": {
       "en": "n/N is the chance of being in a sample of n",
       "ta": "n/N is the chance of being in a sample of n"
      }
     },
     {
      "text": {
       "en": "1/N",
       "ta": "1/N"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "N/n",
       "ta": "N/n"
      },
      "whyWrong": {
       "en": "N/n exceeds 1",
       "ta": "N/n exceeds 1"
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "1 means certain",
       "ta": "1 means certain"
      }
     }
    ],
    "correctText": {
     "en": "1/N",
     "ta": "1/N"
    },
    "explanation": {
     "en": "One unit out of N.",
     "ta": "One unit out of N."
    },
    "fixed": true
   },
   {
    "id": "bm8-9",
    "q": {
     "en": "Heterogeneous groups are divided into homogeneous groups in",
     "ta": "Heterogeneous groups are divided into homogeneous groups in"
    },
    "options": [
     {
      "text": {
       "en": "Non-probability sample",
       "ta": "Non-probability sample"
      },
      "whyWrong": {
       "en": "Selection is not by chance",
       "ta": "Selection is not by chance"
      }
     },
     {
      "text": {
       "en": "Simple random sample",
       "ta": "Simple random sample"
      },
      "whyWrong": {
       "en": "No grouping is done",
       "ta": "No grouping is done"
      }
     },
     {
      "text": {
       "en": "Stratified random sample",
       "ta": "Stratified random sample"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Systematic random sample",
       "ta": "Systematic random sample"
      },
      "whyWrong": {
       "en": "Every kth unit is picked",
       "ta": "Every kth unit is picked"
      }
     }
    ],
    "correctText": {
     "en": "Stratified random sample",
     "ta": "Stratified random sample"
    },
    "explanation": {
     "en": "The groups are called strata.",
     "ta": "The groups are called strata."
    },
    "fixed": true
   },
   {
    "id": "bm8-10",
    "q": {
     "en": "Errors in sampling are of",
     "ta": "Errors in sampling are of"
    },
    "options": [
     {
      "text": {
       "en": "Two types",
       "ta": "Two types"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Three types",
       "ta": "Three types"
      },
      "whyWrong": {
       "en": "Only two main types",
       "ta": "Only two main types"
      }
     },
     {
      "text": {
       "en": "Four types",
       "ta": "Four types"
      },
      "whyWrong": {
       "en": "Only two main types",
       "ta": "Only two main types"
      }
     },
     {
      "text": {
       "en": "Five types",
       "ta": "Five types"
      },
      "whyWrong": {
       "en": "Only two main types",
       "ta": "Only two main types"
      }
     }
    ],
    "correctText": {
     "en": "Two types",
     "ta": "Two types"
    },
    "explanation": {
     "en": "Sampling and non-sampling errors.",
     "ta": "Sampling and non-sampling errors."
    },
    "fixed": true
   },
   {
    "id": "bm8-11",
    "q": {
     "en": "Obtaining the most likely value of a parameter using a statistic is",
     "ta": "Obtaining the most likely value of a parameter using a statistic is"
    },
    "options": [
     {
      "text": {
       "en": "Estimation",
       "ta": "Estimation"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Estimator",
       "ta": "Estimator"
      },
      "whyWrong": {
       "en": "The statistic used to estimate",
       "ta": "The statistic used to estimate"
      }
     },
     {
      "text": {
       "en": "Biased estimate",
       "ta": "Biased estimate"
      },
      "whyWrong": {
       "en": "An estimate with systematic error",
       "ta": "An estimate with systematic error"
      }
     },
     {
      "text": {
       "en": "Standard error",
       "ta": "Standard error"
      },
      "whyWrong": {
       "en": "S.D. of a sampling distribution",
       "ta": "S.D. of a sampling distribution"
      }
     }
    ],
    "correctText": {
     "en": "Estimation",
     "ta": "Estimation"
    },
    "explanation": {
     "en": "The method is estimation.",
     "ta": "The method is estimation."
    },
    "fixed": true
   },
   {
    "id": "bm8-12",
    "q": {
     "en": "An estimator is a statistic used to estimate a",
     "ta": "An estimator is a statistic used to estimate a"
    },
    "options": [
     {
      "text": {
       "en": "Population parameter",
       "ta": "Population parameter"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Biased estimate",
       "ta": "Biased estimate"
      },
      "whyWrong": {
       "en": "That is a kind of result",
       "ta": "That is a kind of result"
      }
     },
     {
      "text": {
       "en": "Sample size",
       "ta": "Sample size"
      },
      "whyWrong": {
       "en": "Sample size is chosen, not estimated",
       "ta": "Sample size is chosen, not estimated"
      }
     },
     {
      "text": {
       "en": "Census",
       "ta": "Census"
      },
      "whyWrong": {
       "en": "Census is a method of collection",
       "ta": "Census is a method of collection"
      }
     }
    ],
    "correctText": {
     "en": "Population parameter",
     "ta": "Population parameter"
    },
    "explanation": {
     "en": "It estimates a parameter.",
     "ta": "It estimates a parameter."
    },
    "fixed": true
   },
   {
    "id": "bm8-13",
    "q": {
     "en": "A relative property comparing one estimator with another",
     "ta": "A relative property comparing one estimator with another"
    },
    "options": [
     {
      "text": {
       "en": "Efficiency",
       "ta": "Efficiency"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Sufficiency",
       "ta": "Sufficiency"
      },
      "whyWrong": {
       "en": "Uses all information",
       "ta": "Uses all information"
      }
     },
     {
      "text": {
       "en": "Unbiasedness",
       "ta": "Unbiasedness"
      },
      "whyWrong": {
       "en": "Expected value equals the parameter",
       "ta": "Expected value equals the parameter"
      }
     },
     {
      "text": {
       "en": "Consistency",
       "ta": "Consistency"
      },
      "whyWrong": {
       "en": "Approaches the parameter as n grows",
       "ta": "Approaches the parameter as n grows"
      }
     }
    ],
    "correctText": {
     "en": "Efficiency",
     "ta": "Efficiency"
    },
    "explanation": {
     "en": "Smaller variance means more efficient.",
     "ta": "Smaller variance means more efficient."
    },
    "fixed": true
   },
   {
    "id": "bm8-14",
    "q": {
     "en": "If P(|θ̂ − θ| < ε) → 1 as n → ∞, θ̂ is",
     "ta": "If P(|θ̂ − θ| < ε) → 1 as n → ∞, θ̂ is"
    },
    "options": [
     {
      "text": {
       "en": "Efficient",
       "ta": "Efficient"
      },
      "whyWrong": {
       "en": "Efficiency compares variances",
       "ta": "Efficiency compares variances"
      }
     },
     {
      "text": {
       "en": "Sufficient",
       "ta": "Sufficient"
      },
      "whyWrong": {
       "en": "Sufficiency is about information",
       "ta": "Sufficiency is about information"
      }
     },
     {
      "text": {
       "en": "Unbiased",
       "ta": "Unbiased"
      },
      "whyWrong": {
       "en": "Unbiased means E(θ̂) = θ",
       "ta": "Unbiased means E(θ̂) = θ"
      }
     },
     {
      "text": {
       "en": "Consistent",
       "ta": "Consistent"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "Consistent",
     "ta": "Consistent"
    },
    "explanation": {
     "en": "Definition of consistency.",
     "ta": "Definition of consistency."
    },
    "fixed": true
   },
   {
    "id": "bm8-15",
    "q": {
     "en": "An estimator containing all information about the parameter is",
     "ta": "An estimator containing all information about the parameter is"
    },
    "options": [
     {
      "text": {
       "en": "Efficient",
       "ta": "Efficient"
      },
      "whyWrong": {
       "en": "Least variance",
       "ta": "Least variance"
      }
     },
     {
      "text": {
       "en": "Sufficient",
       "ta": "Sufficient"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Unbiased",
       "ta": "Unbiased"
      },
      "whyWrong": {
       "en": "E(θ̂) = θ",
       "ta": "E(θ̂) = θ"
      }
     },
     {
      "text": {
       "en": "Consistent",
       "ta": "Consistent"
      },
      "whyWrong": {
       "en": "Converges to θ",
       "ta": "Converges to θ"
      }
     }
    ],
    "correctText": {
     "en": "Sufficient",
     "ta": "Sufficient"
    },
    "explanation": {
     "en": "This is sufficiency.",
     "ta": "This is sufficiency."
    },
    "fixed": true
   },
   {
    "id": "bm8-16",
    "q": {
     "en": "Two numbers between which a parameter is expected to lie give an",
     "ta": "Two numbers between which a parameter is expected to lie give an"
    },
    "options": [
     {
      "text": {
       "en": "Point estimate",
       "ta": "Point estimate"
      },
      "whyWrong": {
       "en": "A single value",
       "ta": "A single value"
      }
     },
     {
      "text": {
       "en": "Interval estimation",
       "ta": "Interval estimation"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Standard error",
       "ta": "Standard error"
      },
      "whyWrong": {
       "en": "A measure of sampling spread",
       "ta": "A measure of sampling spread"
      }
     },
     {
      "text": {
       "en": "Confidence",
       "ta": "Confidence"
      },
      "whyWrong": {
       "en": "The level of assurance",
       "ta": "The level of assurance"
      }
     }
    ],
    "correctText": {
     "en": "Interval estimation",
     "ta": "Interval estimation"
    },
    "explanation": {
     "en": "A range is given.",
     "ta": "A range is given."
    },
    "fixed": true
   },
   {
    "id": "bm8-17",
    "q": {
     "en": "A statement about a population parameter is a",
     "ta": "A statement about a population parameter is a"
    },
    "options": [
     {
      "text": {
       "en": "Hypothesis",
       "ta": "Hypothesis"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Statistic",
       "ta": "Statistic"
      },
      "whyWrong": {
       "en": "A sample measure",
       "ta": "A sample measure"
      }
     },
     {
      "text": {
       "en": "Sample",
       "ta": "Sample"
      },
      "whyWrong": {
       "en": "A part of the population",
       "ta": "A part of the population"
      }
     },
     {
      "text": {
       "en": "Census",
       "ta": "Census"
      },
      "whyWrong": {
       "en": "Study of all units",
       "ta": "Study of all units"
      }
     }
    ],
    "correctText": {
     "en": "Hypothesis",
     "ta": "Hypothesis"
    },
    "explanation": {
     "en": "It is tested using a sample.",
     "ta": "It is tested using a sample."
    },
    "fixed": true
   },
   {
    "id": "bm8-18",
    "q": {
     "en": "Type I error is",
     "ta": "Type I error is"
    },
    "options": [
     {
      "text": {
       "en": "Accept H₀ when true",
       "ta": "Accept H₀ when true"
      },
      "whyWrong": {
       "en": "A correct decision",
       "ta": "A correct decision"
      }
     },
     {
      "text": {
       "en": "Accept H₀ when false",
       "ta": "Accept H₀ when false"
      },
      "whyWrong": {
       "en": "This is Type II error",
       "ta": "This is Type II error"
      }
     },
     {
      "text": {
       "en": "Reject H₀ when true",
       "ta": "Reject H₀ when true"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Reject H₀ when false",
       "ta": "Reject H₀ when false"
      },
      "whyWrong": {
       "en": "A correct decision",
       "ta": "A correct decision"
      }
     }
    ],
    "correctText": {
     "en": "Reject H₀ when true",
     "ta": "Reject H₀ when true"
    },
    "explanation": {
     "en": "Its probability is α.",
     "ta": "Its probability is α."
    },
    "fixed": true
   },
   {
    "id": "bm8-19",
    "q": {
     "en": "Type II error is",
     "ta": "Type II error is"
    },
    "options": [
     {
      "text": {
       "en": "Accept H₀ when wrong",
       "ta": "Accept H₀ when wrong"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Accept H₀ when true",
       "ta": "Accept H₀ when true"
      },
      "whyWrong": {
       "en": "A correct decision",
       "ta": "A correct decision"
      }
     },
     {
      "text": {
       "en": "Reject H₀ when true",
       "ta": "Reject H₀ when true"
      },
      "whyWrong": {
       "en": "This is Type I error",
       "ta": "This is Type I error"
      }
     },
     {
      "text": {
       "en": "Reject H₀ when false",
       "ta": "Reject H₀ when false"
      },
      "whyWrong": {
       "en": "A correct decision",
       "ta": "A correct decision"
      }
     }
    ],
    "correctText": {
     "en": "Accept H₀ when wrong",
     "ta": "Accept H₀ when wrong"
    },
    "explanation": {
     "en": "Its probability is β.",
     "ta": "Its probability is β."
    },
    "fixed": true
   },
   {
    "id": "bm8-20",
    "q": {
     "en": "Standard error of the sample mean is",
     "ta": "Standard error of the sample mean is"
    },
    "options": [
     {
      "text": {
       "en": "σ/√(2n)",
       "ta": "σ/√(2n)"
      },
      "whyWrong": {
       "en": "This is S.E. of sample S.D.",
       "ta": "This is S.E. of sample S.D."
      }
     },
     {
      "text": {
       "en": "σ/n",
       "ta": "σ/n"
      },
      "whyWrong": {
       "en": "n needs a square root",
       "ta": "n needs a square root"
      }
     },
     {
      "text": {
       "en": "σ/√n",
       "ta": "σ/√n"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "σ²/√n",
       "ta": "σ²/√n"
      },
      "whyWrong": {
       "en": "σ must not be squared",
       "ta": "σ must not be squared"
      }
     }
    ],
    "correctText": {
     "en": "σ/√n",
     "ta": "σ/√n"
    },
    "explanation": {
     "en": "S.E. = σ/√n.",
     "ta": "S.E. = σ/√n."
    },
    "fixed": true
   }
  ]
 },
 {
  "num": 9,
  "en": "Applied Statistics",
  "ta": "Applied Statistics",
  "bookBack": [
   {
    "id": "bm9-1",
    "q": {
     "en": "A time series is data recorded",
     "ta": "A time series is data recorded"
    },
    "options": [
     {
      "text": {
       "en": "Periodically",
       "ta": "Periodically"
      },
      "whyWrong": {
       "en": "True, but not the only way",
       "ta": "True, but not the only way"
      }
     },
     {
      "text": {
       "en": "Weekly",
       "ta": "Weekly"
      },
      "whyWrong": {
       "en": "Weekly is just one interval",
       "ta": "Weekly is just one interval"
      }
     },
     {
      "text": {
       "en": "At successive points of time",
       "ta": "At successive points of time"
      },
      "whyWrong": {
       "en": "True, but the others also fit",
       "ta": "True, but the others also fit"
      }
     },
     {
      "text": {
       "en": "All the above",
       "ta": "All the above"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "All the above",
     "ta": "All the above"
    },
    "explanation": {
     "en": "All describe time-ordered data.",
     "ta": "All describe time-ordered data."
    },
    "fixed": true
   },
   {
    "id": "bm9-2",
    "q": {
     "en": "A time series has",
     "ta": "A time series has"
    },
    "options": [
     {
      "text": {
       "en": "Five components",
       "ta": "Five components"
      },
      "whyWrong": {
       "en": "There is no fifth component",
       "ta": "There is no fifth component"
      }
     },
     {
      "text": {
       "en": "Four components",
       "ta": "Four components"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Three components",
       "ta": "Three components"
      },
      "whyWrong": {
       "en": "One component would be left out",
       "ta": "One component would be left out"
      }
     },
     {
      "text": {
       "en": "Two components",
       "ta": "Two components"
      },
      "whyWrong": {
       "en": "Two components would be left out",
       "ta": "Two components would be left out"
      }
     }
    ],
    "correctText": {
     "en": "Four components",
     "ta": "Four components"
    },
    "explanation": {
     "en": "T, S, C and I.",
     "ta": "T, S, C and I."
    },
    "fixed": true
   },
   {
    "id": "bm9-3",
    "q": {
     "en": "The component attached to short-term fluctuation is",
     "ta": "The component attached to short-term fluctuation is"
    },
    "options": [
     {
      "text": {
       "en": "Secular trend",
       "ta": "Secular trend"
      },
      "whyWrong": {
       "en": "This is long term",
       "ta": "This is long term"
      }
     },
     {
      "text": {
       "en": "Seasonal variation",
       "ta": "Seasonal variation"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Cyclic variation",
       "ta": "Cyclic variation"
      },
      "whyWrong": {
       "en": "Spreads over several years",
       "ta": "Spreads over several years"
      }
     },
     {
      "text": {
       "en": "Irregular variation",
       "ta": "Irregular variation"
      },
      "whyWrong": {
       "en": "Unpredictable, from sudden events",
       "ta": "Unpredictable, from sudden events"
      }
     }
    ],
    "correctText": {
     "en": "Seasonal variation",
     "ta": "Seasonal variation"
    },
    "explanation": {
     "en": "Seasonal variation repeats within a year.",
     "ta": "Seasonal variation repeats within a year."
    },
    "fixed": true
   },
   {
    "id": "bm9-4",
    "q": {
     "en": "Seasonal variations are caused by",
     "ta": "Seasonal variations are caused by"
    },
    "options": [
     {
      "text": {
       "en": "Weather",
       "ta": "Weather"
      },
      "whyWrong": {
       "en": "A cause, but not the only one",
       "ta": "A cause, but not the only one"
      }
     },
     {
      "text": {
       "en": "Festivals",
       "ta": "Festivals"
      },
      "whyWrong": {
       "en": "A cause, but not the only one",
       "ta": "A cause, but not the only one"
      }
     },
     {
      "text": {
       "en": "Social customs",
       "ta": "Social customs"
      },
      "whyWrong": {
       "en": "A cause, but not the only one",
       "ta": "A cause, but not the only one"
      }
     },
     {
      "text": {
       "en": "All the above",
       "ta": "All the above"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "All the above",
     "ta": "All the above"
    },
    "explanation": {
     "en": "All repeat yearly.",
     "ta": "All repeat yearly."
    },
    "fixed": true
   },
   {
    "id": "bm9-5",
    "q": {
     "en": "The additive model is",
     "ta": "The additive model is"
    },
    "options": [
     {
      "text": {
       "en": "y = T+S+C×I",
       "ta": "y = T+S+C×I"
      },
      "whyWrong": {
       "en": "C×I is a product",
       "ta": "C×I is a product"
      }
     },
     {
      "text": {
       "en": "y = T+S×C×I",
       "ta": "y = T+S×C×I"
      },
      "whyWrong": {
       "en": "Has products",
       "ta": "Has products"
      }
     },
     {
      "text": {
       "en": "y = T+S+C+I",
       "ta": "y = T+S+C+I"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "y = T+S×C+I",
       "ta": "y = T+S×C+I"
      },
      "whyWrong": {
       "en": "S×C is a product",
       "ta": "S×C is a product"
      }
     }
    ],
    "correctText": {
     "en": "y = T+S+C+I",
     "ta": "y = T+S+C+I"
    },
    "explanation": {
     "en": "All components are added.",
     "ta": "All components are added."
    },
    "fixed": true
   },
   {
    "id": "bm9-6",
    "q": {
     "en": "Least squares method of fitting a trend is",
     "ta": "Least squares method of fitting a trend is"
    },
    "options": [
     {
      "text": {
       "en": "Most exact",
       "ta": "Most exact"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Least exact",
       "ta": "Least exact"
      },
      "whyWrong": {
       "en": "It is the most accurate",
       "ta": "It is the most accurate"
      }
     },
     {
      "text": {
       "en": "Full of subjectivity",
       "ta": "Full of subjectivity"
      },
      "whyWrong": {
       "en": "The freehand method is subjective",
       "ta": "The freehand method is subjective"
      }
     },
     {
      "text": {
       "en": "Mathematically unsolved",
       "ta": "Mathematically unsolved"
      },
      "whyWrong": {
       "en": "It is solved by normal equations",
       "ta": "It is solved by normal equations"
      }
     }
    ],
    "correctText": {
     "en": "Most exact",
     "ta": "Most exact"
    },
    "explanation": {
     "en": "It gives a mathematical best fit.",
     "ta": "It gives a mathematical best fit."
    },
    "fixed": true
   },
   {
    "id": "bm9-7",
    "q": {
     "en": "In y = a + bx, b is",
     "ta": "In y = a + bx, b is"
    },
    "options": [
     {
      "text": {
       "en": "Always positive",
       "ta": "Always positive"
      },
      "whyWrong": {
       "en": "Falls give negative b",
       "ta": "Falls give negative b"
      }
     },
     {
      "text": {
       "en": "Always negative",
       "ta": "Always negative"
      },
      "whyWrong": {
       "en": "Rises give positive b",
       "ta": "Rises give positive b"
      }
     },
     {
      "text": {
       "en": "Positive or negative",
       "ta": "Positive or negative"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Zero",
       "ta": "Zero"
      },
      "whyWrong": {
       "en": "Zero only if there is no trend",
       "ta": "Zero only if there is no trend"
      }
     }
    ],
    "correctText": {
     "en": "Positive or negative",
     "ta": "Positive or negative"
    },
    "explanation": {
     "en": "It depends on the trend.",
     "ta": "It depends on the trend."
    },
    "fixed": true
   },
   {
    "id": "bm9-8",
    "q": {
     "en": "The long-term component is",
     "ta": "The long-term component is"
    },
    "options": [
     {
      "text": {
       "en": "Cyclic variation",
       "ta": "Cyclic variation"
      },
      "whyWrong": {
       "en": "Business cycles",
       "ta": "Business cycles"
      }
     },
     {
      "text": {
       "en": "Secular trend",
       "ta": "Secular trend"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Irregular variation",
       "ta": "Irregular variation"
      },
      "whyWrong": {
       "en": "Sudden unpredictable changes",
       "ta": "Sudden unpredictable changes"
      }
     },
     {
      "text": {
       "en": "Seasonal variation",
       "ta": "Seasonal variation"
      },
      "whyWrong": {
       "en": "Within a year",
       "ta": "Within a year"
      }
     }
    ],
    "correctText": {
     "en": "Secular trend",
     "ta": "Secular trend"
    },
    "explanation": {
     "en": "It shows the long-run direction.",
     "ta": "It shows the long-run direction."
    },
    "fixed": true
   },
   {
    "id": "bm9-9",
    "q": {
     "en": "Seasonal variations occur within",
     "ta": "Seasonal variations occur within"
    },
    "options": [
     {
      "text": {
       "en": "A number of years",
       "ta": "A number of years"
      },
      "whyWrong": {
       "en": "That is cyclic variation",
       "ta": "That is cyclic variation"
      }
     },
     {
      "text": {
       "en": "A year",
       "ta": "A year"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "A month",
       "ta": "A month"
      },
      "whyWrong": {
       "en": "Too narrow",
       "ta": "Too narrow"
      }
     },
     {
      "text": {
       "en": "A week",
       "ta": "A week"
      },
      "whyWrong": {
       "en": "Too narrow",
       "ta": "Too narrow"
      }
     }
    ],
    "correctText": {
     "en": "A year",
     "ta": "A year"
    },
    "explanation": {
     "en": "The period is at most one year.",
     "ta": "The period is at most one year."
    },
    "fixed": true
   },
   {
    "id": "bm9-10",
    "q": {
     "en": "Another name for consumer price index is",
     "ta": "Another name for consumer price index is"
    },
    "options": [
     {
      "text": {
       "en": "Wholesale price index",
       "ta": "Wholesale price index"
      },
      "whyWrong": {
       "en": "Based on wholesale market prices",
       "ta": "Based on wholesale market prices"
      }
     },
     {
      "text": {
       "en": "Cost of living index",
       "ta": "Cost of living index"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Sensitive index",
       "ta": "Sensitive index"
      },
      "whyWrong": {
       "en": "Tracks quickly changing items",
       "ta": "Tracks quickly changing items"
      }
     },
     {
      "text": {
       "en": "Composite index",
       "ta": "Composite index"
      },
      "whyWrong": {
       "en": "Combines several series",
       "ta": "Combines several series"
      }
     }
    ],
    "correctText": {
     "en": "Cost of living index",
     "ta": "Cost of living index"
    },
    "explanation": {
     "en": "It measures living cost.",
     "ta": "It measures living cost."
    },
    "fixed": true
   },
   {
    "id": "bm9-11",
    "q": {
     "en": "Cost of living in two cities is compared by",
     "ta": "Cost of living in two cities is compared by"
    },
    "options": [
     {
      "text": {
       "en": "Consumer price index",
       "ta": "Consumer price index"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Value index",
       "ta": "Value index"
      },
      "whyWrong": {
       "en": "Compares total values",
       "ta": "Compares total values"
      }
     },
     {
      "text": {
       "en": "Volume index",
       "ta": "Volume index"
      },
      "whyWrong": {
       "en": "Compares quantities",
       "ta": "Compares quantities"
      }
     },
     {
      "text": {
       "en": "Un-weighted index",
       "ta": "Un-weighted index"
      },
      "whyWrong": {
       "en": "Ignores importance of items",
       "ta": "Ignores importance of items"
      }
     }
    ],
    "correctText": {
     "en": "Consumer price index",
     "ta": "Consumer price index"
    },
    "explanation": {
     "en": "CPI measures living cost.",
     "ta": "CPI measures living cost."
    },
    "fixed": true
   },
   {
    "id": "bm9-12",
    "q": {
     "en": "Laspeyre’s = 110, Paasche’s = 108: Fisher’s index",
     "ta": "Laspeyre’s = 110, Paasche’s = 108: Fisher’s index"
    },
    "options": [
     {
      "text": {
       "en": "110",
       "ta": "110"
      },
      "whyWrong": {
       "en": "110 is Laspeyre’s",
       "ta": "110 is Laspeyre’s"
      }
     },
     {
      "text": {
       "en": "108",
       "ta": "108"
      },
      "whyWrong": {
       "en": "108 is Paasche’s",
       "ta": "108 is Paasche’s"
      }
     },
     {
      "text": {
       "en": "100",
       "ta": "100"
      },
      "whyWrong": {
       "en": "100 is the base value",
       "ta": "100 is the base value"
      }
     },
     {
      "text": {
       "en": "109",
       "ta": "109"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "109",
     "ta": "109"
    },
    "explanation": {
     "en": "√(110 × 108) ≈ 109.",
     "ta": "√(110 × 108) ≈ 109."
    },
    "fixed": true
   },
   {
    "id": "bm9-13",
    "q": {
     "en": "Most commonly used index number",
     "ta": "Most commonly used index number"
    },
    "options": [
     {
      "text": {
       "en": "Volume index",
       "ta": "Volume index"
      },
      "whyWrong": {
       "en": "Measures quantity change",
       "ta": "Measures quantity change"
      }
     },
     {
      "text": {
       "en": "Value index",
       "ta": "Value index"
      },
      "whyWrong": {
       "en": "Measures value change",
       "ta": "Measures value change"
      }
     },
     {
      "text": {
       "en": "Price index",
       "ta": "Price index"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Simple index",
       "ta": "Simple index"
      },
      "whyWrong": {
       "en": "Unweighted and less used",
       "ta": "Unweighted and less used"
      }
     }
    ],
    "correctText": {
     "en": "Price index",
     "ta": "Price index"
    },
    "explanation": {
     "en": "Price changes matter most.",
     "ta": "Price changes matter most."
    },
    "fixed": true
   },
   {
    "id": "bm9-14",
    "q": {
     "en": "Consumer price index is obtained by",
     "ta": "Consumer price index is obtained by"
    },
    "options": [
     {
      "text": {
       "en": "Paasche’s formula",
       "ta": "Paasche’s formula"
      },
      "whyWrong": {
       "en": "Uses current quantities",
       "ta": "Uses current quantities"
      }
     },
     {
      "text": {
       "en": "Fisher’s ideal formula",
       "ta": "Fisher’s ideal formula"
      },
      "whyWrong": {
       "en": "Geometric mean of two indices",
       "ta": "Geometric mean of two indices"
      }
     },
     {
      "text": {
       "en": "Marshall-Edgeworth formula",
       "ta": "Marshall-Edgeworth formula"
      },
      "whyWrong": {
       "en": "Uses sum of both quantities",
       "ta": "Uses sum of both quantities"
      }
     },
     {
      "text": {
       "en": "Family budget method",
       "ta": "Family budget method"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "Family budget method",
     "ta": "Family budget method"
    },
    "explanation": {
     "en": "Weights come from family spending.",
     "ta": "Weights come from family spending."
    },
    "fixed": true
   },
   {
    "id": "bm9-15",
    "q": {
     "en": "Which satisfies the time reversal test?",
     "ta": "Which satisfies the time reversal test?"
    },
    "options": [
     {
      "text": {
       "en": "Laspeyre’s",
       "ta": "Laspeyre’s"
      },
      "whyWrong": {
       "en": "Base year weights fail the test",
       "ta": "Base year weights fail the test"
      }
     },
     {
      "text": {
       "en": "Paasche’s",
       "ta": "Paasche’s"
      },
      "whyWrong": {
       "en": "Current year weights fail the test",
       "ta": "Current year weights fail the test"
      }
     },
     {
      "text": {
       "en": "Fisher’s",
       "ta": "Fisher’s"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "All of them",
       "ta": "All of them"
      },
      "whyWrong": {
       "en": "Only Fisher’s does",
       "ta": "Only Fisher’s does"
      }
     }
    ],
    "correctText": {
     "en": "Fisher’s",
     "ta": "Fisher’s"
    },
    "explanation": {
     "en": "P₀₁ × P₁₀ = 1.",
     "ta": "P₀₁ × P₁₀ = 1."
    },
    "fixed": true
   },
   {
    "id": "bm9-16",
    "q": {
     "en": "Current period quantities are the weights in",
     "ta": "Current period quantities are the weights in"
    },
    "options": [
     {
      "text": {
       "en": "Laspeyre’s",
       "ta": "Laspeyre’s"
      },
      "whyWrong": {
       "en": "Uses base quantities q₀",
       "ta": "Uses base quantities q₀"
      }
     },
     {
      "text": {
       "en": "Paasche’s",
       "ta": "Paasche’s"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Marshall-Edgeworth",
       "ta": "Marshall-Edgeworth"
      },
      "whyWrong": {
       "en": "Uses q₀ + q₁",
       "ta": "Uses q₀ + q₁"
      }
     },
     {
      "text": {
       "en": "Fisher’s ideal",
       "ta": "Fisher’s ideal"
      },
      "whyWrong": {
       "en": "Combines Laspeyre and Paasche",
       "ta": "Combines Laspeyre and Paasche"
      }
     }
    ],
    "correctText": {
     "en": "Paasche’s",
     "ta": "Paasche’s"
    },
    "explanation": {
     "en": "Paasche uses q₁.",
     "ta": "Paasche uses q₁."
    },
    "fixed": true
   },
   {
    "id": "bm9-17",
    "q": {
     "en": "Numerically measured quantities are plotted on",
     "ta": "Numerically measured quantities are plotted on"
    },
    "options": [
     {
      "text": {
       "en": "p-chart",
       "ta": "p-chart"
      },
      "whyWrong": {
       "en": "Proportion defective",
       "ta": "Proportion defective"
      }
     },
     {
      "text": {
       "en": "c-chart",
       "ta": "c-chart"
      },
      "whyWrong": {
       "en": "Number of defects per unit",
       "ta": "Number of defects per unit"
      }
     },
     {
      "text": {
       "en": "x̄ chart",
       "ta": "x̄ chart"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "np-chart",
       "ta": "np-chart"
      },
      "whyWrong": {
       "en": "Number of defective units",
       "ta": "Number of defective units"
      }
     }
    ],
    "correctText": {
     "en": "x̄ chart",
     "ta": "x̄ chart"
    },
    "explanation": {
     "en": "It is a variable chart.",
     "ta": "It is a variable chart."
    },
    "fixed": true
   },
   {
    "id": "bm9-18",
    "q": {
     "en": "How many causes of variation affect quality?",
     "ta": "How many causes of variation affect quality?"
    },
    "options": [
     {
      "text": {
       "en": "4",
       "ta": "4"
      },
      "whyWrong": {
       "en": "There are only two",
       "ta": "There are only two"
      }
     },
     {
      "text": {
       "en": "3",
       "ta": "3"
      },
      "whyWrong": {
       "en": "There are only two",
       "ta": "There are only two"
      }
     },
     {
      "text": {
       "en": "2",
       "ta": "2"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "One would leave out a type",
       "ta": "One would leave out a type"
      }
     }
    ],
    "correctText": {
     "en": "2",
     "ta": "2"
    },
    "explanation": {
     "en": "Chance and assignable causes.",
     "ta": "Chance and assignable causes."
    },
    "fixed": true
   },
   {
    "id": "bm9-19",
    "q": {
     "en": "Variation due to natural disorder is called",
     "ta": "Variation due to natural disorder is called"
    },
    "options": [
     {
      "text": {
       "en": "Random cause",
       "ta": "Random cause"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Non-random cause",
       "ta": "Non-random cause"
      },
      "whyWrong": {
       "en": "That is an assignable cause",
       "ta": "That is an assignable cause"
      }
     },
     {
      "text": {
       "en": "Human cause",
       "ta": "Human cause"
      },
      "whyWrong": {
       "en": "Human error is assignable",
       "ta": "Human error is assignable"
      }
     },
     {
      "text": {
       "en": "All of them",
       "ta": "All of them"
      },
      "whyWrong": {
       "en": "Only random causes fit",
       "ta": "Only random causes fit"
      }
     }
    ],
    "correctText": {
     "en": "Random cause",
     "ta": "Random cause"
    },
    "explanation": {
     "en": "Natural variation is random.",
     "ta": "Natural variation is random."
    },
    "fixed": true
   },
   {
    "id": "bm9-20",
    "q": {
     "en": "Assignable causes can be due to",
     "ta": "Assignable causes can be due to"
    },
    "options": [
     {
      "text": {
       "en": "Poor raw materials",
       "ta": "Poor raw materials"
      },
      "whyWrong": {
       "en": "One cause, not the only one",
       "ta": "One cause, not the only one"
      }
     },
     {
      "text": {
       "en": "Unskilled labour",
       "ta": "Unskilled labour"
      },
      "whyWrong": {
       "en": "One cause, not the only one",
       "ta": "One cause, not the only one"
      }
     },
     {
      "text": {
       "en": "Faulty machines",
       "ta": "Faulty machines"
      },
      "whyWrong": {
       "en": "One cause, not the only one",
       "ta": "One cause, not the only one"
      }
     },
     {
      "text": {
       "en": "All of them",
       "ta": "All of them"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "All of them",
     "ta": "All of them"
    },
    "explanation": {
     "en": "All can be identified and fixed.",
     "ta": "All can be identified and fixed."
    },
    "fixed": true
   },
   {
    "id": "bm9-21",
    "q": {
     "en": "A control chart consists of",
     "ta": "A control chart consists of"
    },
    "options": [
     {
      "text": {
       "en": "CL, UCL",
       "ta": "CL, UCL"
      },
      "whyWrong": {
       "en": "LCL is missing",
       "ta": "LCL is missing"
      }
     },
     {
      "text": {
       "en": "CL, LCL",
       "ta": "CL, LCL"
      },
      "whyWrong": {
       "en": "UCL is missing",
       "ta": "UCL is missing"
      }
     },
     {
      "text": {
       "en": "CL, LCL, UCL",
       "ta": "CL, LCL, UCL"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "UCL, LCL",
       "ta": "UCL, LCL"
      },
      "whyWrong": {
       "en": "CL is missing",
       "ta": "CL is missing"
      }
     }
    ],
    "correctText": {
     "en": "CL, LCL, UCL",
     "ta": "CL, LCL, UCL"
    },
    "explanation": {
     "en": "Centre line and two limits.",
     "ta": "Centre line and two limits."
    },
    "fixed": true
   },
   {
    "id": "bm9-22",
    "q": {
     "en": "X̄ chart is a",
     "ta": "X̄ chart is a"
    },
    "options": [
     {
      "text": {
       "en": "Attribute chart",
       "ta": "Attribute chart"
      },
      "whyWrong": {
       "en": "Attribute charts are p, np, c",
       "ta": "Attribute charts are p, np, c"
      }
     },
     {
      "text": {
       "en": "Variable chart",
       "ta": "Variable chart"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Neither",
       "ta": "Neither"
      },
      "whyWrong": {
       "en": "It is a variable chart",
       "ta": "It is a variable chart"
      }
     },
     {
      "text": {
       "en": "Both",
       "ta": "Both"
      },
      "whyWrong": {
       "en": "It is not an attribute chart",
       "ta": "It is not an attribute chart"
      }
     }
    ],
    "correctText": {
     "en": "Variable chart",
     "ta": "Variable chart"
    },
    "explanation": {
     "en": "It uses measurements.",
     "ta": "It uses measurements."
    },
    "fixed": true
   },
   {
    "id": "bm9-23",
    "q": {
     "en": "R is calculated as",
     "ta": "R is calculated as"
    },
    "options": [
     {
      "text": {
       "en": "x_max − x_min",
       "ta": "x_max − x_min"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "x_min − x_max",
       "ta": "x_min − x_max"
      },
      "whyWrong": {
       "en": "This gives a negative value",
       "ta": "This gives a negative value"
      }
     },
     {
      "text": {
       "en": "x̄_max − x̄_min",
       "ta": "x̄_max − x̄_min"
      },
      "whyWrong": {
       "en": "That is the range of means",
       "ta": "That is the range of means"
      }
     },
     {
      "text": {
       "en": "x̿_max − x̿_min",
       "ta": "x̿_max − x̿_min"
      },
      "whyWrong": {
       "en": "Not used for R",
       "ta": "Not used for R"
      }
     }
    ],
    "correctText": {
     "en": "x_max − x_min",
     "ta": "x_max − x_min"
    },
    "explanation": {
     "en": "Range = largest − smallest.",
     "ta": "Range = largest − smallest."
    },
    "fixed": true
   },
   {
    "id": "bm9-24",
    "q": {
     "en": "UCL for the X̄ chart is",
     "ta": "UCL for the X̄ chart is"
    },
    "options": [
     {
      "text": {
       "en": "X̄ + A₂R̄",
       "ta": "X̄ + A₂R̄"
      },
      "whyWrong": {
       "en": "Centre must be the grand mean X̿",
       "ta": "Centre must be the grand mean X̿"
      }
     },
     {
      "text": {
       "en": "X̿ + A₂R",
       "ta": "X̿ + A₂R"
      },
      "whyWrong": {
       "en": "R must be the average R̄",
       "ta": "R must be the average R̄"
      }
     },
     {
      "text": {
       "en": "X̿ + A₂R̄",
       "ta": "X̿ + A₂R̄"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "X̿ + A₂R̿",
       "ta": "X̿ + A₂R̿"
      },
      "whyWrong": {
       "en": "R has a single bar",
       "ta": "R has a single bar"
      }
     }
    ],
    "correctText": {
     "en": "X̿ + A₂R̄",
     "ta": "X̿ + A₂R̄"
    },
    "explanation": {
     "en": "UCL = X̿ + A₂R̄.",
     "ta": "UCL = X̿ + A₂R̄."
    },
    "fixed": true
   },
   {
    "id": "bm9-25",
    "q": {
     "en": "LCL for the R chart is",
     "ta": "LCL for the R chart is"
    },
    "options": [
     {
      "text": {
       "en": "D₂R̄",
       "ta": "D₂R̄"
      },
      "whyWrong": {
       "en": "The constant must be D₃",
       "ta": "The constant must be D₃"
      }
     },
     {
      "text": {
       "en": "D₂R̿",
       "ta": "D₂R̿"
      },
      "whyWrong": {
       "en": "Constant and bar are wrong",
       "ta": "Constant and bar are wrong"
      }
     },
     {
      "text": {
       "en": "D₃R̿",
       "ta": "D₃R̿"
      },
      "whyWrong": {
       "en": "R has a single bar",
       "ta": "R has a single bar"
      }
     },
     {
      "text": {
       "en": "D₃R̄",
       "ta": "D₃R̄"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "D₃R̄",
     "ta": "D₃R̄"
    },
    "explanation": {
     "en": "LCL = D₃R̄.",
     "ta": "LCL = D₃R̄."
    },
    "fixed": true
   }
  ]
 },
 {
  "num": 10,
  "en": "Operations Research",
  "ta": "Operations Research",
  "bookBack": [
   {
    "id": "bm10-1",
    "q": {
     "en": "A transportation problem is unbalanced if",
     "ta": "A transportation problem is unbalanced if"
    },
    "options": [
     {
      "text": {
       "en": "Total supply ≠ total demand",
       "ta": "Total supply ≠ total demand"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Total supply = total demand",
       "ta": "Total supply = total demand"
      },
      "whyWrong": {
       "en": "This is a balanced problem",
       "ta": "This is a balanced problem"
      }
     },
     {
      "text": {
       "en": "m = n",
       "ta": "m = n"
      },
      "whyWrong": {
       "en": "m = n describes a square table",
       "ta": "m = n describes a square table"
      }
     },
     {
      "text": {
       "en": "m + n − 1",
       "ta": "m + n − 1"
      },
      "whyWrong": {
       "en": "m + n − 1 counts allocations",
       "ta": "m + n − 1 counts allocations"
      }
     }
    ],
    "correctText": {
     "en": "Total supply ≠ total demand",
     "ta": "Total supply ≠ total demand"
    },
    "explanation": {
     "en": "Supply and demand totals differ.",
     "ta": "Supply and demand totals differ."
    },
    "fixed": true
   },
   {
    "id": "bm10-2",
    "q": {
     "en": "Allocations in a non-degenerate solution",
     "ta": "Allocations in a non-degenerate solution"
    },
    "options": [
     {
      "text": {
       "en": "Equal to m+n−1",
       "ta": "Equal to m+n−1"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Equal to m+n+1",
       "ta": "Equal to m+n+1"
      },
      "whyWrong": {
       "en": "The sign must be minus",
       "ta": "The sign must be minus"
      }
     },
     {
      "text": {
       "en": "Not equal to m+n−1",
       "ta": "Not equal to m+n−1"
      },
      "whyWrong": {
       "en": "That is a degenerate solution",
       "ta": "That is a degenerate solution"
      }
     },
     {
      "text": {
       "en": "Not equal to m+n+1",
       "ta": "Not equal to m+n+1"
      },
      "whyWrong": {
       "en": "This does not define it",
       "ta": "This does not define it"
      }
     }
    ],
    "correctText": {
     "en": "Equal to m+n−1",
     "ta": "Equal to m+n−1"
    },
    "explanation": {
     "en": "Non-degenerate means m+n−1.",
     "ta": "Non-degenerate means m+n−1."
    },
    "fixed": true
   },
   {
    "id": "bm10-3",
    "q": {
     "en": "Allocations in a degenerate solution",
     "ta": "Allocations in a degenerate solution"
    },
    "options": [
     {
      "text": {
       "en": "Equal to m+n−1",
       "ta": "Equal to m+n−1"
      },
      "whyWrong": {
       "en": "That is non-degenerate",
       "ta": "That is non-degenerate"
      }
     },
     {
      "text": {
       "en": "Not equal to m+n−1",
       "ta": "Not equal to m+n−1"
      },
      "whyWrong": {
       "en": "True but not precise",
       "ta": "True but not precise"
      }
     },
     {
      "text": {
       "en": "Less than m+n−1",
       "ta": "Less than m+n−1"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Greater than m+n−1",
       "ta": "Greater than m+n−1"
      },
      "whyWrong": {
       "en": "A basic solution cannot exceed it",
       "ta": "A basic solution cannot exceed it"
      }
     }
    ],
    "correctText": {
     "en": "Less than m+n−1",
     "ta": "Less than m+n−1"
    },
    "explanation": {
     "en": "Fewer than m+n−1.",
     "ta": "Fewer than m+n−1."
    },
    "fixed": true
   },
   {
    "id": "bm10-4",
    "q": {
     "en": "VAM penalty is the difference between the",
     "ta": "VAM penalty is the difference between the"
    },
    "options": [
     {
      "text": {
       "en": "Two largest costs",
       "ta": "Two largest costs"
      },
      "whyWrong": {
       "en": "VAM looks at the cheapest cells",
       "ta": "VAM looks at the cheapest cells"
      }
     },
     {
      "text": {
       "en": "Largest and smallest costs",
       "ta": "Largest and smallest costs"
      },
      "whyWrong": {
       "en": "That is the range",
       "ta": "That is the range"
      }
     },
     {
      "text": {
       "en": "Two smallest costs",
       "ta": "Two smallest costs"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "None of these",
       "ta": "None of these"
      },
      "whyWrong": {
       "en": "A correct option is listed",
       "ta": "A correct option is listed"
      }
     }
    ],
    "correctText": {
     "en": "Two smallest costs",
     "ta": "Two smallest costs"
    },
    "explanation": {
     "en": "Second smallest − smallest.",
     "ta": "Second smallest − smallest."
    },
    "fixed": true
   },
   {
    "id": "bm10-5",
    "q": {
     "en": "Allocations in any row or column of an assignment problem",
     "ta": "Allocations in any row or column of an assignment problem"
    },
    "options": [
     {
      "text": {
       "en": "Exactly one",
       "ta": "Exactly one"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "At least one",
       "ta": "At least one"
      },
      "whyWrong": {
       "en": "More than one is not allowed",
       "ta": "More than one is not allowed"
      }
     },
     {
      "text": {
       "en": "At most one",
       "ta": "At most one"
      },
      "whyWrong": {
       "en": "Zero is not allowed",
       "ta": "Zero is not allowed"
      }
     },
     {
      "text": {
       "en": "None of these",
       "ta": "None of these"
      },
      "whyWrong": {
       "en": "A correct option is listed",
       "ta": "A correct option is listed"
      }
     }
    ],
    "correctText": {
     "en": "Exactly one",
     "ta": "Exactly one"
    },
    "explanation": {
     "en": "One job to one person.",
     "ta": "One job to one person."
    },
    "fixed": true
   },
   {
    "id": "bm10-6",
    "q": {
     "en": "North-West Corner refers to",
     "ta": "North-West Corner refers to"
    },
    "options": [
     {
      "text": {
       "en": "Top left corner",
       "ta": "Top left corner"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Top right corner",
       "ta": "Top right corner"
      },
      "whyWrong": {
       "en": "That is north-east",
       "ta": "That is north-east"
      }
     },
     {
      "text": {
       "en": "Bottom right corner",
       "ta": "Bottom right corner"
      },
      "whyWrong": {
       "en": "That is south-east",
       "ta": "That is south-east"
      }
     },
     {
      "text": {
       "en": "Bottom left corner",
       "ta": "Bottom left corner"
      },
      "whyWrong": {
       "en": "That is south-west",
       "ta": "That is south-west"
      }
     }
    ],
    "correctText": {
     "en": "Top left corner",
     "ta": "Top left corner"
    },
    "explanation": {
     "en": "North is top, west is left.",
     "ta": "North is top, west is left."
    },
    "fixed": true
   },
   {
    "id": "bm10-7",
    "q": {
     "en": "Which method gives a solution nearest to optimal?",
     "ta": "Which method gives a solution nearest to optimal?"
    },
    "options": [
     {
      "text": {
       "en": "NWCM",
       "ta": "NWCM"
      },
      "whyWrong": {
       "en": "NWCM ignores costs",
       "ta": "NWCM ignores costs"
      }
     },
     {
      "text": {
       "en": "LCM",
       "ta": "LCM"
      },
      "whyWrong": {
       "en": "LCM considers only the least cost",
       "ta": "LCM considers only the least cost"
      }
     },
     {
      "text": {
       "en": "VAM",
       "ta": "VAM"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Row minima",
       "ta": "Row minima"
      },
      "whyWrong": {
       "en": "Works row by row only",
       "ta": "Works row by row only"
      }
     }
    ],
    "correctText": {
     "en": "VAM",
     "ta": "VAM"
    },
    "explanation": {
     "en": "VAM uses penalties.",
     "ta": "VAM uses penalties."
    },
    "fixed": true
   },
   {
    "id": "bm10-8",
    "q": {
     "en": "In an assignment problem, xᵢⱼ is",
     "ta": "In an assignment problem, xᵢⱼ is"
    },
    "options": [
     {
      "text": {
       "en": "1",
       "ta": "1"
      },
      "whyWrong": {
       "en": "1 is only for an assigned cell",
       "ta": "1 is only for an assigned cell"
      }
     },
     {
      "text": {
       "en": "0",
       "ta": "0"
      },
      "whyWrong": {
       "en": "0 is only for an unassigned cell",
       "ta": "0 is only for an unassigned cell"
      }
     },
     {
      "text": {
       "en": "1 or 0",
       "ta": "1 or 0"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "None of them",
       "ta": "None of them"
      },
      "whyWrong": {
       "en": "A correct option is listed",
       "ta": "A correct option is listed"
      }
     }
    ],
    "correctText": {
     "en": "1 or 0",
     "ta": "1 or 0"
    },
    "explanation": {
     "en": "Assigned = 1, otherwise 0.",
     "ta": "Assigned = 1, otherwise 0."
    },
    "fixed": true
   },
   {
    "id": "bm10-9",
    "q": {
     "en": "If sources ≠ destinations, the assignment problem is",
     "ta": "If sources ≠ destinations, the assignment problem is"
    },
    "options": [
     {
      "text": {
       "en": "Balanced",
       "ta": "Balanced"
      },
      "whyWrong": {
       "en": "Balanced needs equal numbers",
       "ta": "Balanced needs equal numbers"
      }
     },
     {
      "text": {
       "en": "Unsymmetric",
       "ta": "Unsymmetric"
      },
      "whyWrong": {
       "en": "Not the standard term",
       "ta": "Not the standard term"
      }
     },
     {
      "text": {
       "en": "Symmetric",
       "ta": "Symmetric"
      },
      "whyWrong": {
       "en": "Not the standard term",
       "ta": "Not the standard term"
      }
     },
     {
      "text": {
       "en": "Unbalanced",
       "ta": "Unbalanced"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "Unbalanced",
     "ta": "Unbalanced"
    },
    "explanation": {
     "en": "The cost matrix is not square.",
     "ta": "The cost matrix is not square."
    },
    "fixed": true
   },
   {
    "id": "bm10-10",
    "q": {
     "en": "Purpose of a dummy row or column",
     "ta": "Purpose of a dummy row or column"
    },
    "options": [
     {
      "text": {
       "en": "Prevent degeneracy",
       "ta": "Prevent degeneracy"
      },
      "whyWrong": {
       "en": "Degeneracy is a transportation issue",
       "ta": "Degeneracy is a transportation issue"
      }
     },
     {
      "text": {
       "en": "Balance activities and resources",
       "ta": "Balance activities and resources"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "Represent a dummy problem",
       "ta": "Represent a dummy problem"
      },
      "whyWrong": {
       "en": "There is no dummy problem",
       "ta": "There is no dummy problem"
      }
     },
     {
      "text": {
       "en": "None of these",
       "ta": "None of these"
      },
      "whyWrong": {
       "en": "A correct option is listed",
       "ta": "A correct option is listed"
      }
     }
    ],
    "correctText": {
     "en": "Balance activities and resources",
     "ta": "Balance activities and resources"
    },
    "explanation": {
     "en": "It makes the matrix square.",
     "ta": "It makes the matrix square."
    },
    "fixed": true
   },
   {
    "id": "bm10-11",
    "q": {
     "en": "An assignment solution is optimal if each row and column has",
     "ta": "An assignment solution is optimal if each row and column has"
    },
    "options": [
     {
      "text": {
       "en": "No assignment",
       "ta": "No assignment"
      },
      "whyWrong": {
       "en": "Then nothing is assigned",
       "ta": "Then nothing is assigned"
      }
     },
     {
      "text": {
       "en": "At least one",
       "ta": "At least one"
      },
      "whyWrong": {
       "en": "More than one is not allowed",
       "ta": "More than one is not allowed"
      }
     },
     {
      "text": {
       "en": "At most one",
       "ta": "At most one"
      },
      "whyWrong": {
       "en": "Zero is not allowed",
       "ta": "Zero is not allowed"
      }
     },
     {
      "text": {
       "en": "Exactly one",
       "ta": "Exactly one"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "Exactly one",
     "ta": "Exactly one"
    },
    "explanation": {
     "en": "Exactly one assignment each.",
     "ta": "Exactly one assignment each."
    },
    "fixed": true
   },
   {
    "id": "bm10-12",
    "q": {
     "en": "Four workers, three jobs: number of assignments",
     "ta": "Four workers, three jobs: number of assignments"
    },
    "options": [
     {
      "text": {
       "en": "4",
       "ta": "4"
      },
      "whyWrong": {
       "en": "One worker stays idle",
       "ta": "One worker stays idle"
      }
     },
     {
      "text": {
       "en": "3",
       "ta": "3"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     },
     {
      "text": {
       "en": "7",
       "ta": "7"
      },
      "whyWrong": {
       "en": "7 adds workers and jobs",
       "ta": "7 adds workers and jobs"
      }
     },
     {
      "text": {
       "en": "12",
       "ta": "12"
      },
      "whyWrong": {
       "en": "12 is the number of cells",
       "ta": "12 is the number of cells"
      }
     }
    ],
    "correctText": {
     "en": "3",
     "ta": "3"
    },
    "explanation": {
     "en": "Limited by the 3 jobs.",
     "ta": "Limited by the 3 jobs."
    },
    "fixed": true
   },
   {
    "id": "bm10-13",
    "q": {
     "en": "Decision theory is concerned with",
     "ta": "Decision theory is concerned with"
    },
    "options": [
     {
      "text": {
       "en": "Analysing available information",
       "ta": "Analysing available information"
      },
      "whyWrong": {
       "en": "True, but not the only one",
       "ta": "True, but not the only one"
      }
     },
     {
      "text": {
       "en": "Decisions under certainty",
       "ta": "Decisions under certainty"
      },
      "whyWrong": {
       "en": "True, but not the only one",
       "ta": "True, but not the only one"
      }
     },
     {
      "text": {
       "en": "Optimal decisions in sequential problems",
       "ta": "Optimal decisions in sequential problems"
      },
      "whyWrong": {
       "en": "True, but not the only one",
       "ta": "True, but not the only one"
      }
     },
     {
      "text": {
       "en": "All of the above",
       "ta": "All of the above"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "All of the above",
     "ta": "All of the above"
    },
    "explanation": {
     "en": "All are covered.",
     "ta": "All are covered."
    },
    "fixed": true
   },
   {
    "id": "bm10-14",
    "q": {
     "en": "A decision-making environment is",
     "ta": "A decision-making environment is"
    },
    "options": [
     {
      "text": {
       "en": "Certainty",
       "ta": "Certainty"
      },
      "whyWrong": {
       "en": "One type only",
       "ta": "One type only"
      }
     },
     {
      "text": {
       "en": "Uncertainty",
       "ta": "Uncertainty"
      },
      "whyWrong": {
       "en": "One type only",
       "ta": "One type only"
      }
     },
     {
      "text": {
       "en": "Risk",
       "ta": "Risk"
      },
      "whyWrong": {
       "en": "One type only",
       "ta": "One type only"
      }
     },
     {
      "text": {
       "en": "All of the above",
       "ta": "All of the above"
      },
      "whyWrong": {
       "en": "",
       "ta": ""
      }
     }
    ],
    "correctText": {
     "en": "All of the above",
     "ta": "All of the above"
    },
    "explanation": {
     "en": "There are all three types.",
     "ta": "There are all three types."
    },
    "fixed": true
   }
  ]
 }
];
