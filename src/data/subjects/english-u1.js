/* እንግሊዝኛ — Unit 1: My Family — ሙሉ ኖት እና ሙሉ ፈተና */
(function () {
  const s = window.G1_SUBJECTS.english;
  s.chapters.push({
    id: 'eng-u1',
    number: 1,
    title: 'Unit 1: My Family (የእኔ ቤተሰብ)',
    subtitle: 'ሰላምታ (Greetings)፣ ራስን ማስተዋወቅ፣ የቤተሰብ አባላት፣ He/She/My/Your እና የቤተሰብ ዓረፍተ ነገሮች',
    pages: 'ገጽ 1–26',
    sections: [
      {
        heading: '1.1 Greetings and Self-Introduction (ሰላምታ እና ራስን ማስተዋወቅ)',
        callouts: [
          { type: 'mint', title: 'Greetings — ሰላምታ', text: 'ጠዋት «Good morning!»፣ ከሰዓት «Good afternoon!»፣ ምሽት «Good evening!» እንላለን። «Hello!» እና «Hi!» በማንኛውም ጊዜ ይሠራሉ። ሲለያዩ «Goodbye!» ይባላል።' },
          { type: 'blue', title: 'Introducing Yourself — ራስን ማስተዋወቅ', text: '«My name is Saad.» (ስሜ ሰዓድ ነው።) «I am in Grade 1.» (በ1ኛ ክፍል ነኝ።) «I am seven years old.» (ዕድሜዬ ሰባት ዓመት ነው።) ጥያቄዎቹ፡ «What is your name?» እና «How old are you?» ናቸው።' }
        ],
        bilingual: [
          { en: 'Good morning', am: 'እንደምን አደሩ (ጠዋት)' },
          { en: 'Good afternoon', am: 'እንደምን ዋሉ (ከሰዓት)' },
          { en: 'Good evening', am: 'እንደምን አመሹ (ምሽት)' },
          { en: 'Hello / Hi', am: 'ሰላም' },
          { en: 'Goodbye', am: 'ደህና ሁኑ' },
          { en: 'My name is ...', am: 'ስሜ ... ነው' }
        ],
        qa: [
          { q: 'Question: What is your name?', a: 'Answer: My name is Saad.' },
          { q: 'Question: How do you greet in the morning?', a: 'Answer: Good morning!' }
        ],
        bullets: [
          'Greetings ሰላምታ ለመስጠት የሚያገለግሉ ቃላት ናቸው።',
          '«My name is ...» ስምን ለመግለጽ ይጠቅማል።',
          '«I am in Grade 1» የየትኛው ክፍል መሆንን ይነግራል።',
          'ሰላምታ ሲሰጡ ፈገግ አድርጎ ማየት ጨዋነት ነው።'
        ]
      },
      {
        heading: '1.2 Family Members (የቤተሰብ አባላት)',
        callouts: [
          { type: 'mint', title: 'Family Members', text: 'Father = አባት | Mother = እናት | Brother = ወንድም | Sister = እህት | Grandfather = አያት (ወንድ) | Grandmother = አያት (ሴት) | Uncle = አጎት | Aunt = አክስት | Cousin = የአጎት/የአክስት ልጅ።' },
          { type: 'blue', title: 'Talking About Your Family', text: '«This is my father.» (ይህ አባቴ ነው።) «This is my mother.» «I have one brother.» (አንድ ወንድም አለኝ።) «She is my sister.» (እሷ እህቴ ነው።) «He is my grandfather.» (እሱ አያቴ ነው።)' }
        ],
        bilingual: [
          { en: 'father', am: 'አባት' },
          { en: 'mother', am: 'እናት' },
          { en: 'brother', am: 'ወንድም' },
          { en: 'sister', am: 'እህት' },
          { en: 'grandfather / grandmother', am: 'አያት (ወንድ / ሴት)' },
          { en: 'uncle / aunt', am: 'አጎት / አክስት' },
          { en: 'cousin', am: 'የአጎት ወይም የአክስት ልጅ' }
        ],
        qa: [
          { q: 'Question: Who is your father?', a: 'Answer: This is my father.' },
          { q: 'Question: What is «እህት» in English?', a: 'Answer: Sister.' }
        ],
        bullets: [
          'Family members በእንግሊዝኛ መታወቅ ስለ ቤተሰብ ለመናገር ይረዳል።',
          '«He» ለወንድ፣ «She» ለሴት ይጠቀማል።',
          '«This is ...» አንድን ሰው ለማስተዋወቅ ይሠራል።',
          'የቤተሰብ አባላትን ስም ማወቅ ጥሩ ነው።'
        ]
      },
      {
        heading: '1.3 Pronouns and Possessives (He/She/It, My/Your/His/Her)',
        callouts: [
          { type: 'mint', title: 'Subject Pronouns', text: 'I = እኔ | You = አንተ/አንቺ | He = እሱ | She = እሷ | It = እሱ/እሷ (ለነገርና ለእንስሳ) | We = እኛ | They = እነሱ።' },
          { type: 'blue', title: 'Possessive Adjectives', text: 'My = የእኔ | Your = የአንተ/የአንቺ | His = የእሱ | Her = የእሷ | Our = የእኛ | Their = የእነሱ። ምሳሌ፡ «My mother is kind.» «Her name is Hiwot.» «His father is a farmer.»' }
        ],
        qa: [
          { q: 'Question: Which pronoun do we use for a girl?', a: 'Answer: She.' },
          { q: 'Question: Complete: ____ name is Saad. (My / She)', a: 'Answer: My name is Saad.' }
        ],
        bullets: [
          'He ለወንድ፣ She ለሴት፣ It ለነገር ይጠቀማል።',
          'My = የእኔ፣ Your = የአንተ/የአንቺ።',
          'His = የእሱ፣ Her = የእሷ።',
          'Pronoun ከስም በፊት ሲመጣ ማንነቱን ያሳያል።'
        ]
      },
      {
        heading: '1.4 Talking About Family in Sentences (በዓረፍተ ነገር ስለ ቤተሰብ መናገር)',
        callouts: [
          { type: 'mint', title: 'Simple Sentences', text: '«I have a father and a mother.» (አባትና እናት አሉኝ።) «My father is a teacher.» (አባቴ መምህር ነው።) «My mother is a nurse.» (እናቴ ነርስ ናት።) «I love my family.» (ቤተሰቤን እወዳለሁ።)' },
          { type: 'blue', title: 'Number: One and Many', text: 'One brother → two brothers | One sister → two sisters። «a» ወይም «an» ከአንድ ነገር ፊት ይመጣል፡ a father, a mother, an uncle። «I have two sisters» ሁለት እህቶች አሉኝ ማለት ነው።' }
        ],
        qa: [
          { q: 'Question: What is «I love my family» in Amharic?', a: 'Answer: ቤተሰቤን እወዳለሁ።' },
          { q: 'Question: How do you say «አንድ ወንድም አለኝ» in English?', a: 'Answer: I have one brother.' }
        ],
        bullets: [
          '«I have ...» ቤተሰብ መኖሩን ይነግራል።',
          'ብዙ ሲሆን በስሙ መጨረሻ «s» ይጨመራል፡ brothers, sisters።',
          '«a» ከተነባቢ ፊት፣ «an» ከአናባቢ ፊት ይጠቀማል (a father, an uncle)።',
          'አጭርና ቀላል ዓረፍተ ነገሮችን መለማመድ አስፈላጊ ነው።'
        ]
      },
      {
        heading: '1.5 Summary and Common Mistakes (ማጠቃለያ እና የተለመዱ ስህተቶች)',
        callouts: [
          { type: 'mint', title: 'Summary', text: 'Greetings፡ Good morning, Good afternoon, Good evening, Hello, Goodbye። Family፡ father, mother, brother, sister፣ ... Pronouns፡ I, you, he, she, it, we, they። Possessives፡ my, your, his, her, our, their።' },
          { type: 'blue', title: 'Common Mistakes', text: '«He is my mother» ስህተት ነው፤ «She is my mother» ነው። «I is» ሳይሆን «I am» ነው። «My name Saad» ሳይሆን «My name is Saad» ነው። ስምን ለመግለጽ «is» መጨመር ያስፈልጋል።' }
        ],
        qa: [
          { q: 'Question: Which is correct: «She are my sister» or «She is my sister»?', a: 'Answer: She is my sister.' },
          { q: 'Question: What is «እንደምን አደሩ» in English?', a: 'Answer: Good morning.' }
        ],
        bullets: [
          'He/She ከ «is» ጋር ይመጣሉ፤ I ከ «am» ጋር።',
          'You/We/They ከ «are» ጋር ይመጣሉ።',
          'ሰላምታ ከጊዜው ጋር ማዛመድ ያስፈልጋል።'
        ]
      }
    ],
    exam: {
      trueFalse: [
        { q: '«Good morning» ጠዋት ለመሰላሰል ይጠቀማል።', answer: true, explanation: 'ትክክል! «Good morning» ጠዋት ይባላል።' },
        { q: '«Father» ማለት እናት ማለት ነው።', answer: false, explanation: 'ሐሰት! Father = አባት፤ Mother = እናት።' },
        { q: '«She is my sister» ትክክለኛ ዓረፍተ ነገር ነው።', answer: true, explanation: 'ትክክል! She = እሷ፣ sister = እህት።' },
        { q: '«I is in Grade 1» ትክክል ነው።', answer: false, explanation: 'ሐሰት! «I am in Grade 1» መሆን አለበት።' },
        { q: '«My name is Saad» ስምን ለመግለጽ ይጠቀማል።', answer: true, explanation: 'ትክክል! «My name is ...» ስምን ይነግራል።' },
        { q: '«Goodbye» ሲለያዩ የሚባል ሰላምታ ነው።', answer: true, explanation: 'ትክክል! «Goodbye» = ደህና ሁኑ።' }
      ],
      mcq: [
        { q: 'What is «አባት» in English?', options: ['mother', 'father', 'sister', 'brother'], answer: 1, explanation: 'Father = አባት።' },
        { q: 'What is «እህት» in English?', options: ['brother', 'aunt', 'sister', 'mother'], answer: 2, explanation: 'Sister = እህት።' },
        { q: 'Which greeting is used in the morning?', options: ['Good night', 'Good morning', 'Goodbye', 'Good evening'], answer: 1, explanation: 'ጠዋት «Good morning» ይባላል።' },
        { q: 'Complete: «____ name is Saad.»', options: ['She', 'My', 'He', 'It'], answer: 1, explanation: '«My name is Saad» = ስሜ ሰዓድ ነው።' },
        { q: 'Which pronoun is used for a boy?', options: ['She', 'He', 'It', 'They'], answer: 1, explanation: 'He = እሱ (ለወንድ)።' },
        { q: '«This is my mother.» means:', options: ['ይህ አባቴ ነው', 'ይህ እናቴ ነው', 'ይህ እህቴ ነው', 'ይህ ወንድሜ ነው'], answer: 1, explanation: 'Mother = እናት ስለሆነ «ይህ እናቴ ነው» ማለት ነው።' },
        { q: 'How do you say «ዕድሜዬ ሰባት ዓመት ነው» in English?', options: ['I am seven years old.', 'I have seven years.', 'My name is seven.', 'She is seven years old.'], answer: 0, explanation: '«I am seven years old» = ዕድሜዬ ሰባት ዓመት ነው።' },
        { q: 'Which one is in the family?', options: ['book', 'pencil', 'grandmother', 'table'], answer: 2, explanation: 'Grandmother = አያት (ሴት)፤ የቤተሰብ አባል ነው።' }
      ],
      matching: {
        items: [
          { left: 'father', answer: 'ሀ', explanation: 'father = አባት።' },
          { left: 'mother', answer: 'ለ', explanation: 'mother = እናት።' },
          { left: 'brother', answer: 'ሐ', explanation: 'brother = ወንድም።' },
          { left: 'sister', answer: 'መ', explanation: 'sister = እህት።' },
          { left: 'grandmother', answer: 'ሠ', explanation: 'grandmother = አያት (ሴት)።' },
          { left: 'uncle', answer: 'ሰ', explanation: 'uncle = አጎት።' }
        ],
        choices: [
          { key: 'ሀ', text: 'አባት' },
          { key: 'ለ', text: 'እናት' },
          { key: 'ሐ', text: 'ወንድም' },
          { key: 'መ', text: 'እህት' },
          { key: 'ሠ', text: 'አያት (ሴት)' },
          { key: 'ሰ', text: 'አጎት' }
        ]
      },
      fillBlank: [
        { q: '____ morning! (ጠዋት ሰላምታ)', answer: ['Good'], explanation: 'Good morning።' },
        { q: 'My ____ is Saad.', answer: ['name'], explanation: 'My name is Saad።' },
        { q: 'She is my ____. (እህቴ)', answer: ['sister'], explanation: 'sister = እህት።' },
        { q: 'I ____ in Grade 1.', answer: ['am'], explanation: 'I am in Grade 1።' },
        { q: 'He ____ my father.', answer: ['is'], explanation: 'He is my father።' },
        { q: '____ are you? I am seven years old.', answer: ['How old'], explanation: 'How old are you? = ዕድሜህ ስንት ነው?' }
      ],
      conceptual: [
        { q: 'ሰላምታ ስንሰጥ ከጊዜው ጋር የሚዛመድ ቃል መምረጥ ለምን አስፈላጊ ነው?', options: ['ጨዋነትን ስለሚያሳይና ትክክለኛ ግንኙነት ስለሚሰጥ', 'ምክንያት የለውም', 'ለመቁጠር ስለሆነ', 'ለመጻፍ ብቻ'], answer: 0, explanation: 'ትክክለኛ ሰላምታ ከጊዜው ጋር መስማማት ጨዋነትን ያሳያል።' },
        { q: '«I have a brother» ማለት ምን ማለት ነው?', options: ['አንድ ወንድም አለኝ', 'ወንድሜ ነው', 'ወንድሜ የለም', 'ሁለት ወንድሞች አሉኝ'], answer: 0, explanation: '«I have a brother» = አንድ ወንድም አለኝ።' },
        { q: '«He» እና «She» መቼ ይለያያሉ?', options: ['He ለወንድ፣ She ለሴት', 'ሁለቱም ለሴት', 'ሁለቱም ለወንድ', 'ለነገር ብቻ'], answer: 0, explanation: 'He ለወንድ፣ She ለሴት ይጠቀማል።' },
        { q: '«This is my father» ለምን ይጠቅማል?', options: ['አባትን ለማስተዋወቅ', 'ለመቁጠር', 'ሰዓት ለማወቅ', 'ቀለም ለመግለጽ'], answer: 0, explanation: '«This is my father» = ይህ አባቴ ነው፤ አባትን ለማስተዋወቅ ይጠቀማል።' }
      ]
    }
  });
})();
