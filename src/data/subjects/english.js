/* =========================================================
   እንግሊዝኛ — English for Ethiopia Grade 1 Student's Book
   ALL 8 Units — Bilingual EN + AM Study Notes &
   24 Interactive Exam Questions per Unit (192 Total)
   ========================================================= */
(function () {
const englishSubject = {
  id: 'english',
  title: 'እንግሊዝኛ',
  englishTitle: 'English for Ethiopia — Grade 1',
  icon: '🔤',
  pageCount: '132 ገጾች',
  sourceLabel: 'English for Ethiopia Student’s Book (Grade 1)',
  totalPlannedChapters: 8,
  chapters: [
    /* ================= UNIT 1 ================= */
    {
      id: 'eng-u1',
      number: 1,
      title: 'Unit 1: My Family (የእኔ ቤተሰብ)',
      subtitle: 'ሰላምታ (Greetings)፣ ራስን ማስተዋወቅ፣ የቤተሰብ አባላት እና He/She/My/Your',
      pages: 'ገጽ 1–26',
      sections: [
        {
          heading: '1.1 Greetings & Self-Introduction (ሰላምታ እና ራስን ማስተዋወቅ)',
          callouts: [
            { type: 'mint', title: 'ዋና ሕግ — ሰላምታ', text: 'በእንግሊዝኛ ሰዎችን ስናገኝ «Hello» (ሰላም) ወይም «Hi» (ሃይ) እንላለን። ስማችንን ስንናገር «My name is ...» (ስሜ ... ነው) እንላለን።' },
            { type: 'blue', title: 'ምሳሌ ንግግር (Dialogue)', text: 'A: Hello! What is your name? (ሰላም! ስምህ/ሽ ማን ነው?) → B: My name is Abebe. (ስሜ አበበ ነው።)' }
          ],
          bilingual: [
            { en: 'Hello / Hi', am: 'ሄሎ / ሃይ — ሰላም ማለት ነው።' },
            { en: 'Good morning', am: 'ጉድ ሞርኒንግ — እንዴት አደርክ? / እንደምን አደሩ? (ጠዋት)።' },
            { en: 'Good afternoon', am: 'ጉድ አፍተርኑን — እንዴት ዋልክ? / እንደምን ዋሉ? (ከሰዓት)።' },
            { en: 'What is your name?', am: 'ዋት ኢዝ ዩር ኔም? — ስምህ / ስምሽ ማን ነው?' },
            { en: 'My name is ...', am: 'ማይ ኔም ኢዝ ... — ስሜ ... ነው።' },
            { en: 'How are you?', am: 'ሃው አር ዩ? — እንዴት ነህ / ነሽ?' },
            { en: 'I am fine, thank you.', am: 'አይ አም ፋይን፣ ቴንክ ዩ — ደህና ነኝ፣ አመሰግናለሁ።' },
            { en: 'Goodbye!', am: 'ጉድባይ! — ደህና ሁን / ሰላም ሁኑ!' }
          ]
        },
        {
          heading: '1.2 Family Members & Pronouns (የቤተሰብ አባላት)',
          callouts: [
            { type: 'mint', title: 'He እና She', text: '«He» (ሂ) ለወንድ («እሱ»)፣ «She» (ሺ) ለሴት («እሷ») እንጠቀማለን!' },
            { type: 'blue', title: 'ምሳሌ', text: 'This is my father. He is tall. (ይህ አባቴ ነው። እሱ ረጅም ነው።) | This is my mother. She is kind. (ይህች እናቴ ናት። እሷ ደግ ናት።)' }
          ],
          bilingual: [
            { en: 'Father', am: 'ፋዘር — አባት' },
            { en: 'Mother', am: 'ማዘር — እናት' },
            { en: 'Brother', am: 'ብራዘር — ወንድም' },
            { en: 'Sister', am: 'ሲስተር — እህት' },
            { en: 'Grandfather', am: 'ግራንድፋዘር — አያት (ወንድ)' },
            { en: 'Grandmother', am: 'ግራንድማዘር — አያት (ሴት)' },
            { en: 'Baby', am: 'ቤቢ — ሕፃን / ትንሽ ልጅ' },
            { en: 'My family', am: 'ማይ ፋሚሊ — የእኔ ቤተሰብ' }
          ]
        }
      ],
      exam: {
        trueFalse: [
          { q: '«Father» ማለት በአማርኛ «እናት» ማለት ነው።', answer: false, explanation: 'ሐሰት! Father ማለት «አባት» ነው። እናት «Mother» ነው።' },
          { q: '«My name is ...» ማለት «ስሜ ... ነው» ማለት ነው።', answer: true, explanation: 'ትክክል! ራሳችንን ስናስተዋውቅ እንጠቀምበታለን።' },
          { q: '«She» ለወንድ («እሱ») እንጠቀማለን።', answer: false, explanation: 'ሐሰት! «She» ለሴት («እሷ») ነው። ለወንድ «He» ነው።' },
          { q: '«Brother» ማለት «ወንድም» ማለት ነው።', answer: true, explanation: 'ትክክል!' },
          { q: '«I am fine, thank you» ማለት «ደህና ነኝ፣ አመሰግናለሁ» ማለት ነው።', answer: true, explanation: 'ትክክል!' }
        ],
        mcq: [
          { q: '«Mother» ማለት በአማርኛ ምንድን ነው?', options: ['አባት', 'እናት', 'ወንድም', 'እህት'], answer: 1, explanation: 'Mother = እናት።' },
          { q: '«What is your name?» ሲባል ምን ብለን እንመልሳለን?', options: ['Goodbye!', 'My name is ...', 'Father', 'Good morning'], answer: 1, explanation: 'ስምህ ማን ነው? ሲባል «My name is ...» (ስሜ ... ነው) እንላለን።' },
          { q: '«Sister» ማለት ምንድን ነው?', options: ['እህት', 'ወንድም', 'አያት', 'ሕፃን'], answer: 0, explanation: 'Sister = እህት።' },
          { q: 'ለሴት (ለእናት ወይም ለእህት) የምንጠቀመው ቃል የቱ ነው?', options: ['He', 'She', 'It', 'My'], answer: 1, explanation: 'She = እሷ (ለሴት)።' },
          { q: '«Grandfather» ማለት ምንድን ነው?', options: ['ወንድ አያት', 'ሴት አያት', 'አባት', 'ወንድም'], answer: 0, explanation: 'Grandfather = ወንድ አያት።' },
          { q: '«Hello» ማለት ምንድን ነው?', options: ['ደህና ሁን', 'ሰላም', 'አመሰግናለሁ', 'ቤተሰብ'], answer: 1, explanation: 'Hello = ሰላም።' }
        ],
        matching: {
          items: [
            { left: 'Father', answer: 'ለ', explanation: 'Father = አባት።' },
            { left: 'Mother', answer: 'ሀ', explanation: 'Mother = እናት።' },
            { left: 'Brother', answer: 'መ', explanation: 'Brother = ወንድም።' },
            { left: 'Sister', answer: 'ሐ', explanation: 'Sister = እህት።' },
            { left: 'Baby', answer: 'ሠ', explanation: 'Baby = ሕፃን።' }
          ],
          choices: [
            { key: 'ሀ', text: 'እናት' },
            { key: 'ለ', text: 'አባት' },
            { key: 'ሐ', text: 'እህት' },
            { key: 'መ', text: 'ወንድም' },
            { key: 'ሠ', text: 'ሕፃን' }
          ]
        },
        fillBlank: [
          { q: 'My ________ is Hanna. (ስሜ ሐና ነው።)', answer: ['name'], explanation: 'My name is Hanna.' },
          { q: 'This is my ________. (ይህ አባቴ ነው። — በእንግሊዝኛ)', answer: ['father'], explanation: 'Father = አባት።' },
          { q: '________ is my sister. (እሷ እህቴ ናት።)', answer: ['she'], explanation: 'She = እሷ (ለሴት)።' },
          { q: '________ is my brother. (እሱ ወንድሜ ነው።)', answer: ['he'], explanation: 'He = እሱ (ለወንድ)።' },
          { q: 'I am ________, thank you. (ደህና ነኝ፣ አመሰግናለሁ።)', answer: ['fine'], explanation: 'I am fine, thank you.' }
        ],
        conceptual: [
          { q: '«How are you?» ማለት ምን ማለት ነው?', options: ['ስምህ ማን ነው?', 'እንዴት ነህ / ነሽ?', 'ደህና ሁን', 'እናቴ ናት'], answer: 1, explanation: 'How are you? = እንዴት ነህ/ነሽ? መልሱ «I am fine, thank you.» (ደህና ነኝ፣ አመሰግናለሁ) ነው።' },
          { q: '«This is my family.» ማለት ምን ማለት ነው?', options: ['ይህ ትምህርት ቤቴ ነው', 'ይህ ቤተሰቤ ነው', 'ይህ እርሳሴ ነው', 'እንደምን አደሩ'], answer: 1, explanation: 'This is my family = ይህ የእኔ ቤተሰብ ነው።' },
          { q: '«He» እና «She» ልዩነታቸው ምንድን ነው?', options: ['He ለወንድ (እሱ)፣ She ለሴት (እሷ)', 'He ለሴት፣ She ለወንድ', 'ሁለቱም አንድ ናቸው', 'ለቀለም ናቸው'], answer: 0, explanation: 'He = እሱ (ወንድ)፣ She = እሷ (ሴት)።' }
        ]
      }
    },

    /* ================= UNIT 2 ================= */
    {
      id: 'eng-u2',
      number: 2,
      title: 'Unit 2: Times of The Day (የቀን ክፍሎች)',
      subtitle: 'ጠዋት፣ ከሰዓት፣ ምሽት፣ ሌሊት እና ተገቢ ሰላምታዎች',
      pages: 'ገጽ 27–42',
      sections: [
        {
          heading: '2.1 Parts of the Day & Greetings (የቀን ክፍሎችና ሰላምታዎች)',
          callouts: [
            { type: 'mint', title: 'ዋና ሕግ', text: 'ሰላምታችን እንደ ቀኑ ጊዜ ይለያያል፡ ጠዋት = Good morning | ከሰዓት = Good afternoon | ምሽት = Good evening | መኝታ = Good night!' },
            { type: 'blue', title: 'ምሳሌ', text: 'When we wake up, we say: Good morning! (ከእንቅልፋችን ስንነሳ «እንደምን አደሩ?» እንላለን።)' }
          ],
          bilingual: [
            { en: 'Morning', am: 'ሞርኒንግ — ጠዋት (ፀሐይ ስትወጣ)' },
            { en: 'Afternoon', am: 'አፍተርኑን — ከሰዓት (ቀን)' },
            { en: 'Evening', am: 'ኢቭኒንግ — ምሽት' },
            { en: 'Night', am: 'ናይት — ሌሊት / ማታ' },
            { en: 'Good morning', am: 'ጉድ ሞርኒንግ — እንደምን አደርክ/አደሩ' },
            { en: 'Good afternoon', am: 'ጉድ አፍተርኑን — እንደምን ዋልክ/ዋሉ' },
            { en: 'Good evening', am: 'ጉድ ኢቭኒንግ — እንደምን አመሸህ/አመሹ' },
            { en: 'Good night', am: 'ጉድ ናይት — ደህና እደር (ለመኝታ)' }
          ]
        }
      ],
      exam: {
        trueFalse: [
          { q: '«Good morning» የሚባለው ጠዋት ነው።', answer: true, explanation: 'ትክክል! Good morning = እንደምን አደርክ/አደሩ (ጠዋት)።' },
          { q: '«Good night» ጠዋት ወደ ትምህርት ቤት ስንሄድ እንላለን።', answer: false, explanation: 'ሐሰት! «Good night» ማታ ልንተኛ ስንል ነው።' },
          { q: '«Afternoon» ማለት ከሰዓት ማለት ነው።', answer: true, explanation: 'ትክክል!' },
          { q: '«Evening» ማለት ምሽት ማለት ነው።', answer: true, explanation: 'ትክክል!' },
          { q: '«Morning» ማለት ሌሊት ማለት ነው።', answer: false, explanation: 'ሐሰት! Morning ማለት ጠዋት ነው።' }
        ],
        mcq: [
          { q: 'ከእንቅልፋችን ስንነሳ የምንለው ሰላምታ የቱ ነው?', options: ['Good night', 'Good morning', 'Good evening', 'Goodbye'], answer: 1, explanation: 'ጠዋት Good morning! እንላለን።' },
          { q: '«Good afternoon» ማለት በአማርኛ ምንድን ነው?', options: ['እንደምን አደርክ?', 'እንደምን ዋልክ?', 'እንደምን አመሸህ?', 'ደህና እደር'], answer: 1, explanation: 'Good afternoon = እንደምን ዋልክ/ዋሉ (ከሰዓት)።' },
          { q: 'ማታ ልንተኛ ስንል ምን እንላለን?', options: ['Good morning', 'Good afternoon', 'Good night', 'Hello'], answer: 2, explanation: 'Good night = ደህና እደር።' },
          { q: '«Evening» ማለት ምንድን ነው?', options: ['ጠዋት', 'ከሰዓት', 'ምሽት', 'ሳምንት'], answer: 2, explanation: 'Evening = ምሽት።' },
          { q: '«Night» ማለት ምንድን ነው?', options: ['ቀን', 'ሌሊት', 'ጠዋት', 'ከሰዓት'], answer: 1, explanation: 'Night = ሌሊት።' },
          { q: 'በ«Good evening» ጊዜ የምንሰጠው ሰላምታ የቱ ነው?', options: ['እንደምን አመሸህ/አመሹ?', 'እንደምን አደርክ?', 'እንደምን ዋልክ?', 'ስምህ ማን ነው?'], answer: 0, explanation: 'Good evening = እንደምን አመሸህ/አመሹ።' }
        ],
        matching: {
          items: [
            { left: 'Morning', answer: 'ለ', explanation: 'Morning = ጠዋት።' },
            { left: 'Afternoon', answer: 'ሀ', explanation: 'Afternoon = ከሰዓት።' },
            { left: 'Evening', answer: 'መ', explanation: 'Evening = ምሽት።' },
            { left: 'Night', answer: 'ሐ', explanation: 'Night = ሌሊት።' },
            { left: 'Good night', answer: 'ሠ', explanation: 'Good night = ደህና እደር።' }
          ],
          choices: [
            { key: 'ሀ', text: 'ከሰዓት' },
            { key: 'ለ', text: 'ጠዋት' },
            { key: 'ሐ', text: 'ሌሊት' },
            { key: 'መ', text: 'ምሽት' },
            { key: 'ሠ', text: 'ደህና እደር' }
          ]
        },
        fillBlank: [
          { q: 'Good ________! (ጠዋት — እንደምን አደርክ!)', answer: ['morning'], explanation: 'Good morning!' },
          { q: 'Good ________! (ከሰዓት — እንደምን ዋልክ!)', answer: ['afternoon'], explanation: 'Good afternoon!' },
          { q: 'Good ________! (ምሽት — እንደምን አመሸህ!)', answer: ['evening'], explanation: 'Good evening!' },
          { q: 'Good ________! (መኝታ — ደህና እደር!)', answer: ['night'], explanation: 'Good night!' },
          { q: 'The sun rises in the ________. (ፀሐይ የምትወጣው ጠዋት ነው።)', answer: ['morning'], explanation: 'In the morning = ጠዋት።' }
        ],
        conceptual: [
          { q: '«Good morning» ማለት ምን ማለት ነው?', options: ['እንደምን አደርክ / እንደምን አደሩ', 'እንደምን ዋልክ', 'ደህና እደር', 'ስምህ ማን ነው'], answer: 0, explanation: 'Good morning ጠዋት የምንለው ሰላምታ ነው።' },
          { q: '«What time of the day is it?» ማለት ምን ማለት ነው?', options: ['ስምህ ማን ነው?', 'የቀኑ የትኛው ክፍል ነው?', 'ቀለሙ ምንድን ነው?', 'እናትህ ማን ናት?'], answer: 1, explanation: 'የቀኑ የትኛው ክፍል (ጠዋት/ከሰዓት/ምሽት/ሌሊት) እንደሆነ መጠየቂያ ነው።' },
          { q: 'ከ«Good evening» እና «Good night» ልዩነቱ ምንድን ነው?', options: ['Good evening ምሽት ሰላምታ ነው፤ Good night ልንተኛ ስንል ነው', 'ምንም ልዩነት የላቸውም', 'Good night ጠዋት ነው', 'Good evening ቀን ነው'], answer: 0, explanation: 'Evening ምሽት ስንገናኝ፣ Night ደግሞ ለመኝታ ስንሰነባበት ነው።' }
        ]
      }
    },

    /* ================= UNIT 3 ================= */
    {
      id: 'eng-u3',
      number: 3,
      title: 'Unit 3: Colours (ቀለማት)',
      subtitle: 'ቀይ፣ ሰማያዊ፣ አረንጓዴ፣ ቢጫ፣ ጥቁር፣ ነጭ እና «What colour is it?»',
      pages: 'ገጽ 43–52',
      sections: [
        {
          heading: '3.1 Names of Colours (የቀለማት ስሞች)',
          callouts: [
            { type: 'mint', title: 'ዋና ጥያቄ እና መልስ', text: 'What colour is it? (ቀለሙ ምንድን ነው?) → It is red. (ቀይ ነው።)' },
            { type: 'blue', title: 'የኢትዮጵያ ሰንደቅ ዓላማ ቀለማት', text: 'Green (አረንጓዴ)፣ Yellow (ቢጫ)፣ Red (ቀይ)!' }
          ],
          bilingual: [
            { en: 'Red', am: 'ሬድ — ቀይ' },
            { en: 'Blue', am: 'ብሉ — ሰማያዊ' },
            { en: 'Green', am: 'ግሪን — አረንጓዴ' },
            { en: 'Yellow', am: 'የሎው — ቢጫ' },
            { en: 'Black', am: 'ብላክ — ጥቁር' },
            { en: 'White', am: 'ዋይት — ነጭ' },
            { en: 'Orange', am: 'ኦሬንጅ — ብርቱካናማ' },
            { en: 'Brown', am: 'ብራውን — ቡናማ' }
          ]
        }
      ],
      exam: {
        trueFalse: [
          { q: '«Green» ማለት በአማርኛ «አረንጓዴ» ማለት ነው።', answer: true, explanation: 'ትክክል!' },
          { q: '«Red» ማለት «ቢጫ» ማለት ነው።', answer: false, explanation: 'ሐሰት! Red = ቀይ። ቢጫ = Yellow።' },
          { q: '«White» ማለት «ነጭ» ነው።', answer: true, explanation: 'ትክክል!' },
          { q: '«Black» ማለት «ሰማያዊ» ነው።', answer: false, explanation: 'ሐሰት! Black = ጥቁር። ሰማያዊ = Blue።' },
          { q: 'የኢትዮጵያ ባንዲራ ቀለማት Green, Yellow, Red ናቸው።', answer: true, explanation: 'ትክክል! አረንጓዴ፣ ቢጫ፣ ቀይ።' }
        ],
        mcq: [
          { q: '«Yellow» ማለት በአማርኛ ምንድን ነው?', options: ['ቀይ', 'ቢጫ', 'አረንጓዴ', 'ጥቁር'], answer: 1, explanation: 'Yellow = ቢጫ።' },
          { q: '«ሰማያዊ» በእንግሊዝኛ ምን ይባላል?', options: ['Green', 'Blue', 'White', 'Brown'], answer: 1, explanation: 'Blue = ሰማያዊ።' },
          { q: '«Black» ማለት ምንድን ነው?', options: ['ነጭ', 'ጥቁር', 'ቀይ', 'ቢጫ'], answer: 1, explanation: 'Black = ጥቁር።' },
          { q: '«What colour is it?» ማለት ምንድን ነው?', options: ['ስንት ነው?', 'ቀለሙ ምንድን ነው?', 'ስምህ ማን ነው?', 'የት ነው?'], answer: 1, explanation: 'What colour is it? = ቀለሙ ምንድን ነው?' },
          { q: 'የወተት (milk) ቀለም በእንግሊዝኛ ምንድን ነው?', options: ['Black', 'White', 'Green', 'Red'], answer: 1, explanation: 'ወተት ነጭ (white) ነው።' },
          { q: 'የቅጠል (leaf) ቀለም በእንግሊዝኛ ምንድን ነው?', options: ['Green', 'Yellow', 'Blue', 'Red'], answer: 0, explanation: 'ቅጠል አረንጓዴ (green) ነው።' }
        ],
        matching: {
          items: [
            { left: 'Red', answer: 'ሐ', explanation: 'Red = ቀይ።' },
            { left: 'Blue', answer: 'ሀ', explanation: 'Blue = ሰማያዊ።' },
            { left: 'Green', answer: 'ሠ', explanation: 'Green = አረንጓዴ።' },
            { left: 'Yellow', answer: 'ለ', explanation: 'Yellow = ቢጫ።' },
            { left: 'White', answer: 'መ', explanation: 'White = ነጭ።' }
          ],
          choices: [
            { key: 'ሀ', text: 'ሰማያዊ' },
            { key: 'ለ', text: 'ቢጫ' },
            { key: 'ሐ', text: 'ቀይ' },
            { key: 'መ', text: 'ነጭ' },
            { key: 'ሠ', text: 'አረንጓዴ' }
          ]
        },
        fillBlank: [
          { q: '«ቀይ» በእንግሊዝኛ ________ ነው።', answer: ['red'], explanation: 'Red = ቀይ።' },
          { q: '«አረንጓዴ» በእንግሊዝኛ ________ ነው።', answer: ['green'], explanation: 'Green = አረንጓዴ።' },
          { q: '«ቢጫ» በእንግሊዝኛ ________ ነው።', answer: ['yellow'], explanation: 'Yellow = ቢጫ።' },
          { q: '«ጥቁር» በእንግሊዝኛ ________ ነው።', answer: ['black'], explanation: 'Black = ጥቁር።' },
          { q: 'It is ________. (ሰማያዊ ነው።)', answer: ['blue'], explanation: 'Blue = ሰማያዊ።' }
        ],
        conceptual: [
          { q: '«It is red.» ማለት ምን ማለት ነው?', options: ['ቀለሙ ቀይ ነው', 'ቀለሙ አረንጓዴ ነው', 'አንድ እርሳስ ነው', 'ሰላም'], answer: 0, explanation: 'It is red = እሱ ቀይ ነው።' },
          { q: '«My favourite colour is blue.» ማለት ምን ማለት ነው?', options: ['የምወደው ቀለም ሰማያዊ ነው', 'ሰማያዊ አልወድም', 'ቀይ ኳስ', 'ነጭ ቤት'], answer: 0, explanation: 'favourite colour = የምወደው ቀለም።' },
          { q: '«Colours» ማለት ምን ማለት ነው?', options: ['ቁጥሮች', 'ቀለማት', 'እንስሳት', 'ቤተሰብ'], answer: 1, explanation: 'Colour = ቀለም፣ Colours = ቀለማት።' }
        ]
      }
    },

    /* ================= UNIT 4 ================= */
    {
      id: 'eng-u4',
      number: 4,
      title: 'Unit 4: Plants (ተክሎች)',
      subtitle: 'የተክል ክፍሎች (root, stem, leaf, flower, fruit) እና ዛፍ/አበባ',
      pages: 'ገጽ 53–68',
      sections: [
        {
          heading: '4.1 Parts of a Plant (የተክል ክፍሎች)',
          callouts: [
            { type: 'mint', title: 'ዋና ጽንሰ-ሐሳብ', text: 'ተክል (Plant) ሕይወት ያለው ፍጡር ሲሆን ውሃ፣ አፈር እና የፀሐይ ብርሃን ያስፈልገዋል።' },
            { type: 'blue', title: 'ምሳሌ', text: 'This is a tree. (ይህ ዛፍ ነው።) | It has green leaves. (አረንጓዴ ቅጠሎች አሉት።)' }
          ],
          bilingual: [
            { en: 'Plant', am: 'ፕላንት — ተክል' },
            { en: 'Tree', am: 'ትሪ — ዛፍ' },
            { en: 'Root', am: 'ሩት — ሥር (በአፈር ውስጥ ያለ)' },
            { en: 'Stem', am: 'ስቴም — ግንድ' },
            { en: 'Leaf / Leaves', am: 'ሊፍ / ሊቭዝ — ቅጠል / ቅጠሎች' },
            { en: 'Flower', am: 'ፍላወር — አበባ' },
            { en: 'Fruit', am: 'ፍሩት — ፍሬ' },
            { en: 'Seed', am: 'ሲድ — ዘር' }
          ]
        }
      ],
      exam: {
        trueFalse: [
          { q: '«Tree» ማለት በአማርኛ «ዛፍ» ነው።', answer: true, explanation: 'ትክክል!' },
          { q: '«Root» ማለት «አበባ» ነው።', answer: false, explanation: 'ሐሰት! Root = ሥር። አበባ = Flower።' },
          { q: '«Leaf» ማለት «ቅጠል» ነው።', answer: true, explanation: 'ትክክል!' },
          { q: '«Fruit» ማለት «ፍሬ» ነው።', answer: true, explanation: 'ትክክል!' },
          { q: '«Flower» ማለት «ግንድ» ነው።', answer: false, explanation: 'ሐሰት! Flower = አበባ። ግንድ = Stem።' }
        ],
        mcq: [
          { q: '«Root» ማለት ምንድን ነው?', options: ['ቅጠል', 'ሥር', 'አበባ', 'ፍሬ'], answer: 1, explanation: 'Root = ሥር።' },
          { q: '«Flower» ማለት ምንድን ነው?', options: ['አበባ', 'ዛፍ', 'ግንድ', 'ዘር'], answer: 0, explanation: 'Flower = አበባ።' },
          { q: '«ግንድ» በእንግሊዝኛ ምን ይባላል?', options: ['Root', 'Stem', 'Leaf', 'Seed'], answer: 1, explanation: 'Stem = ግንድ።' },
          { q: '«Seed» ማለት ምንድን ነው?', options: ['ዘር', 'ፍሬ', 'አበባ', 'ቅጠል'], answer: 0, explanation: 'Seed = ዘር።' },
          { q: '«Fruit» ማለት ምንድን ነው?', options: ['ፍሬ', 'ዛፍ', 'ሥር', 'አፈር'], answer: 0, explanation: 'Fruit = ፍሬ።' },
          { q: 'ተክል (Plant) እንዲያድግ ከሚያስፈልጉት አንዱ የቱ ነው?', options: ['Water (ውሃ)', 'Toys (መጫወቻ)', 'Books (መጽሐፍ)', 'Shoes (ጫማ)'], answer: 0, explanation: 'ተክል ውሃ (water)፣ አፈር እና የፀሐይ ብርሃን ያስፈልገዋል።' }
        ],
        matching: {
          items: [
            { left: 'Root', answer: 'ለ', explanation: 'Root = ሥር።' },
            { left: 'Stem', answer: 'ሀ', explanation: 'Stem = ግንድ።' },
            { left: 'Leaf', answer: 'መ', explanation: 'Leaf = ቅጠል (ብዙ፡ Leaves)።' },
            { left: 'Flower', answer: 'ሐ', explanation: 'Flower = አበባ።' },
            { left: 'Fruit', answer: 'ሠ', explanation: 'Fruit = ፍሬ።' }
          ],
          choices: [
            { key: 'ሀ', text: 'ግንድ' },
            { key: 'ለ', text: 'ሥር' },
            { key: 'ሐ', text: 'አበባ' },
            { key: 'መ', text: 'ቅጠል' },
            { key: 'ሠ', text: 'ፍሬ' }
          ]
        },
        fillBlank: [
          { q: '«ዛፍ» በእንግሊዝኛ ________ ነው።', answer: ['tree'], explanation: 'Tree = ዛፍ።' },
          { q: '«አበባ» በእንግሊዝኛ ________ ነው።', answer: ['flower'], explanation: 'Flower = አበባ።' },
          { q: '«ቅጠል» በእንግሊዝኛ ________ ነው።', answer: ['leaf'], explanation: 'Leaf = ቅጠል።' },
          { q: '«ሥር» በእንግሊዝኛ ________ ነው።', answer: ['root'], explanation: 'Root = ሥር።' },
          { q: '«ፍሬ» በእንግሊዝኛ ________ ነው።', answer: ['fruit'], explanation: 'Fruit = ፍሬ።' }
        ],
        conceptual: [
          { q: '«Plant» ማለት ምን ማለት ነው?', options: ['ተክል (ዛፍ፣ አበባ፣ ሣር)', 'እንስሳ', 'ቀለም', 'ሰዓት'], answer: 0, explanation: 'Plant = ተክል።' },
          { q: 'የ«Root (ሥር)» ዋና ጥቅም ምንድን ነው?', options: ['ተክሉን በአፈር መያዝና ውሃ መምጠጥ', 'በአየር መብረር', 'መጮህ', 'ቀለም መቀየር'], answer: 0, explanation: 'ሥር ተክሉን በአፈር ውስጥ ያጸናል፣ ውሃና ማዕድንም ይወስዳል።' },
          { q: '«This is a green leaf.» ማለት ምን ማለት ነው?', options: ['ይህ አረንጓዴ ቅጠል ነው', 'ይህ ቀይ አበባ ነው', 'ይህ ትልቅ ዛፍ ነው', 'ይህ ጣፋጭ ፍሬ ነው'], answer: 0, explanation: 'green = አረንጓዴ፣ leaf = ቅጠል።' }
        ]
      }
    },

    /* ================= UNIT 5 ================= */
    {
      id: 'eng-u5',
      number: 5,
      title: 'Unit 5: Domestic Animals (የቤት እንስሳት)',
      subtitle: 'ላም፣ ውሻ፣ ድመት፣ በግ፣ ፍየል፣ ዶሮ፣ አህያ እና ድምጻቸው',
      pages: 'ገጽ 69–88',
      sections: [
        {
          heading: '5.1 Common Domestic Animals (የተለመዱ የቤት እንስሳት)',
          callouts: [
            { type: 'mint', title: 'Domestic Animals ምንድን ናቸው?', text: 'በቤት ወይም በእርሻ አካባቢ ከሰው ጋር የሚኖሩና ለሰው የሚጠቅሙ እንስሳት (ወተት፣ እንቁላል፣ ጥበቃ) ናቸው።' },
            { type: 'blue', title: 'ምሳሌ', text: 'A cow gives us milk. (ላም ወተት ትሰጠናለች።) | A hen gives us eggs. (ዶሮ እንቁላል ትሰጠናለች።)' }
          ],
          bilingual: [
            { en: 'Cow', am: 'ካው — ላም' },
            { en: 'Ox', am: 'ኦክስ — በሬ' },
            { en: 'Dog', am: 'ዶግ — ውሻ' },
            { en: 'Cat', am: 'ካት — ድመት' },
            { en: 'Sheep', am: 'ሺፕ — በግ' },
            { en: 'Goat', am: 'ጎት — ፍየል' },
            { en: 'Hen / Chicken', am: 'ሄን / ቺክን — ዶሮ' },
            { en: 'Donkey', am: 'ዶንኪ — አህያ' }
          ]
        }
      ],
      exam: {
        trueFalse: [
          { q: '«Cow» ማለት በአማርኛ «ላም» ነው።', answer: true, explanation: 'ትክክል!' },
          { q: '«Cat» ማለት «ውሻ» ነው።', answer: false, explanation: 'ሐሰት! Cat = ድመት። ውሻ = Dog።' },
          { q: '«Sheep» ማለት «በግ» ነው።', answer: true, explanation: 'ትክክል!' },
          { q: '«Goat» ማለት «አህያ» ነው።', answer: false, explanation: 'ሐሰት! Goat = ፍየል። አህያ = Donkey።' },
          { q: '«Hen» እንቁላል (eggs) ትሰጠናለች።', answer: true, explanation: 'ትክክል!' }
        ],
        mcq: [
          { q: '«Dog» ማለት ምንድን ነው?', options: ['ድመት', 'ውሻ', 'በግ', 'ፍየል'], answer: 1, explanation: 'Dog = ውሻ።' },
          { q: 'ወተት የምትሰጠን እንስሳ የቱ ናት?', options: ['Cow (ላም)', 'Dog (ውሻ)', 'Cat (ድመት)', 'Hen (ዶሮ)'], answer: 0, explanation: 'Cow (ላም) ወተት ትሰጠናለች።' },
          { q: '«Donkey» ማለት ምንድን ነው?', options: ['በሬ', 'አህያ', 'ፍየል', 'ዶሮ'], answer: 1, explanation: 'Donkey = አህያ።' },
          { q: '«ፍየል» በእንግሊዝኛ ምን ይባላል?', options: ['Sheep', 'Goat', 'Cow', 'Cat'], answer: 1, explanation: 'Goat = ፍየል።' },
          { q: '«Chicken / Hen» ማለት ምንድን ነው?', options: ['ላም', 'ዶሮ', 'በግ', 'ውሻ'], answer: 1, explanation: 'Hen = ዶሮ።' },
          { q: '«Ox» ማለት ምንድን ነው?', options: ['ላም', 'በሬ', 'አህያ', 'ድመት'], answer: 1, explanation: 'Ox = በሬ።' }
        ],
        matching: {
          items: [
            { left: 'Cow', answer: 'ሐ', explanation: 'Cow = ላም።' },
            { left: 'Dog', answer: 'ሀ', explanation: 'Dog = ውሻ።' },
            { left: 'Cat', answer: 'ሠ', explanation: 'Cat = ድመት።' },
            { left: 'Sheep', answer: 'ለ', explanation: 'Sheep = በግ።' },
            { left: 'Goat', answer: 'መ', explanation: 'Goat = ፍየል።' }
          ],
          choices: [
            { key: 'ሀ', text: 'ውሻ' },
            { key: 'ለ', text: 'በግ' },
            { key: 'ሐ', text: 'ላም' },
            { key: 'መ', text: 'ፍየል' },
            { key: 'ሠ', text: 'ድመት' }
          ]
        },
        fillBlank: [
          { q: 'A ________ gives us milk. (ላም ወተት ትሰጠናለች።)', answer: ['cow'], explanation: 'Cow = ላም።' },
          { q: '«ውሻ» በእንግሊዝኛ ________ ነው።', answer: ['dog'], explanation: 'Dog = ውሻ።' },
          { q: '«ድመት» በእንግሊዝኛ ________ ነው።', answer: ['cat'], explanation: 'Cat = ድመት።' },
          { q: '«በግ» በእንግሊዝኛ ________ ነው።', answer: ['sheep'], explanation: 'Sheep = በግ።' },
          { q: '«ዶሮ» በእንግሊዝኛ ________ ነው።', answer: ['hen', 'chicken'], explanation: 'Hen / Chicken = ዶሮ።' }
        ],
        conceptual: [
          { q: '«Domestic animals» ማለት ምን ማለት ነው?', options: ['በቤት/እርሻ ከሰው ጋር የሚኖሩ እንስሳት', 'የጫካ አውሬዎች', 'ተክሎች', 'ቀለማት'], answer: 0, explanation: 'Domestic animals ማለት ከሰው ጋር ተላምደው የሚኖሩና የሚጠቅሙ የቤት እንስሳት ናቸው።' },
          { q: '«A cow gives us milk.» ማለት ምን ማለት ነው?', options: ['ላም ወተት ትሰጠናለች', 'ዶሮ እንቁላል ትጥላለች', 'ውሻ ይጮሃል', 'ድመት ትተኛለች'], answer: 0, explanation: 'gives us = ትሰጠናለች፣ milk = ወተት።' },
          { q: '«This is a black cat.» ማለት ምን ማለት ነው?', options: ['ይህች ጥቁር ድመት ናት', 'ይህ ነጭ ውሻ ነው', 'ይህች ላም ናት', 'ይህ በግ ነው'], answer: 0, explanation: 'black = ጥቁር፣ cat = ድመት።' }
        ]
      }
    },

    /* ================= UNIT 6 ================= */
    {
      id: 'eng-u6',
      number: 6,
      title: 'Unit 6: Hot and Cold Weather (ሞቃትና ቀዝቃዛ የአየር ንብረት)',
      subtitle: 'ፀሐያማ፣ ዝናባማ፣ ሞቃት፣ ቀዝቃዛ እና ተገቢ ልብሶች',
      pages: 'ገጽ 89–98',
      sections: [
        {
          heading: '6.1 Weather Words (የአየር ሁኔታ ቃላት)',
          callouts: [
            { type: 'mint', title: 'ዋና ጥያቄ', text: 'What is the weather like? (የአየር ሁኔታው ምን ይመስላል?) → It is sunny / rainy / hot / cold!' },
            { type: 'blue', title: 'ልብስና አየር', text: 'When it is cold, we wear a jacket/sweater. (ሲቀዘቅዝ ጃኬት/ሹራብ እንለብሳለን።) When it is rainy, we use an umbrella. (ሲዘንብ ጃንጥላ እንይዛለን።)' }
          ],
          bilingual: [
            { en: 'Hot', am: 'ሆት — ሞቃት / ሙቅ' },
            { en: 'Cold', am: 'ኮልድ — ቀዝቃዛ / ብርድ' },
            { en: 'Sunny', am: 'ሰኒ — ፀሐያማ' },
            { en: 'Rainy', am: 'ሬኒ — ዝናባማ' },
            { en: 'Cloudy', am: 'ክላውዲ — ደመናማ' },
            { en: 'Windy', am: 'ዊንዲ — ነፋሻማ' },
            { en: 'Umbrella', am: 'አምብሬላ — ጃንጥላ' },
            { en: 'Jacket', am: 'ጃኬት — ጃኬት' }
          ]
        }
      ],
      exam: {
        trueFalse: [
          { q: '«Hot» ማለት በአማርኛ «ቀዝቃዛ» ነው።', answer: false, explanation: 'ሐሰት! Hot = ሞቃት። ቀዝቃዛ = Cold።' },
          { q: '«Rainy» ማለት «ዝናባማ» ነው።', answer: true, explanation: 'ትክክል!' },
          { q: '«Umbrella» ማለት «ጃንጥላ» ነው።', answer: true, explanation: 'ትክክል!' },
          { q: '«Sunny» ማለት «ደመናማ» ነው።', answer: false, explanation: 'ሐሰት! Sunny = ፀሐያማ። ደመናማ = Cloudy።' },
          { q: 'ሲቀዘቅዝ (cold) ጃኬት እንለብሳለን።', answer: true, explanation: 'ትክክል!' }
        ],
        mcq: [
          { q: '«Cold» ማለት ምንድን ነው?', options: ['ሞቃት', 'ቀዝቃዛ', 'ፀሐያማ', 'ዝናባማ'], answer: 1, explanation: 'Cold = ቀዝቃዛ።' },
          { q: 'ሲዘንብ (rainy) የምንይዘው ምንድን ነው?', options: ['Umbrella (ጃንጥላ)', 'Ball (ኳስ)', 'Pencil (እርሳስ)', 'Hat (ቆብ)'], answer: 0, explanation: 'Umbrella = ጃንጥላ።' },
          { q: '«Cloudy» ማለት ምንድን ነው?', options: ['ፀሐያማ', 'ደመናማ', 'ነፋሻማ', 'ሞቃት'], answer: 1, explanation: 'Cloudy = ደመናማ።' },
          { q: '«Windy» ማለት ምንድን ነው?', options: ['ነፋሻማ', 'ዝናባማ', 'ቀዝቃዛ', 'ሞቃት'], answer: 0, explanation: 'Windy = ነፋሻማ።' },
          { q: '«ፀሐያማ» በእንግሊዝኛ ምንድን ነው?', options: ['Rainy', 'Sunny', 'Cold', 'Cloudy'], answer: 1, explanation: 'Sunny = ፀሐያማ።' },
          { q: '«Hot» የ«Cold» ተቃራኒ ነው።', options: ['አዎ (Yes)', 'አይደለም (No)', 'አላውቅም', 'ሁለቱም አንድ ናቸው'], answer: 0, explanation: 'Hot (ሞቃት) ↔ Cold (ቀዝቃዛ)።' }
        ],
        matching: {
          items: [
            { left: 'Hot', answer: 'ለ', explanation: 'Hot = ሞቃት።' },
            { left: 'Cold', answer: 'ሀ', explanation: 'Cold = ቀዝቃዛ።' },
            { left: 'Sunny', answer: 'መ', explanation: 'Sunny = ፀሐያማ።' },
            { left: 'Rainy', answer: 'ሐ', explanation: 'Rainy = ዝናባማ።' },
            { left: 'Umbrella', answer: 'ሠ', explanation: 'Umbrella = ጃንጥላ።' }
          ],
          choices: [
            { key: 'ሀ', text: 'ቀዝቃዛ' },
            { key: 'ለ', text: 'ሞቃት' },
            { key: 'ሐ', text: 'ዝናባማ' },
            { key: 'መ', text: 'ፀሐያማ' },
            { key: 'ሠ', text: 'ጃንጥላ' }
          ]
        },
        fillBlank: [
          { q: 'It is ________ today. (ዛሬ ሞቃት ነው።)', answer: ['hot'], explanation: 'Hot = ሞቃት።' },
          { q: 'It is ________ today. (ዛሬ ቀዝቃዛ ነው።)', answer: ['cold'], explanation: 'Cold = ቀዝቃዛ።' },
          { q: '«ዝናባማ» በእንግሊዝኛ ________ ነው።', answer: ['rainy'], explanation: 'Rainy = ዝናባማ።' },
          { q: '«ፀሐያማ» በእንግሊዝኛ ________ ነው።', answer: ['sunny'], explanation: 'Sunny = ፀሐያማ።' },
          { q: '«ጃንጥላ» በእንግሊዝኛ ________ ነው።', answer: ['umbrella'], explanation: 'Umbrella = ጃንጥላ።' }
        ],
        conceptual: [
          { q: '«What is the weather like?» ማለት ምን ማለት ነው?', options: ['የአየር ሁኔታው ምን ይመስላል?', 'ስምህ ማን ነው?', 'ስንት ሰዓት ነው?', 'ቀለሙ ምንድን ነው?'], answer: 0, explanation: 'Weather = የአየር ሁኔታ።' },
          { q: '«It is raining.» ማለት ምን ማለት ነው?', options: ['ፀሐይ ወጥታለች', 'ዝናብ እየዘነበ ነው', 'ነፋስ ይነፍሳል', 'ሌሊት ነው'], answer: 1, explanation: 'It is raining = ዝናብ እየዘነበ ነው።' },
          { q: '«Wear a jacket when it is cold.» ማለት ምን ማለት ነው?', options: ['ሲቀዘቅዝ ጃኬት ልበስ', 'ሲሞቅ ጃኬት ልበስ', 'ሲዘንብ ሩጥ', 'ማታ ተኛ'], answer: 0, explanation: 'Wear a jacket = ጃኬት ልበስ፣ when it is cold = ሲቀዘቅዝ።' }
        ]
      }
    },

    /* ================= UNIT 7 ================= */
    {
      id: 'eng-u7',
      number: 7,
      title: 'Unit 7: My Role Model (የእኔ አርአያ)',
      subtitle: 'አርአያ (Role model)፣ የኢትዮጵያ ጀግና አትሌቶች (ቀነኒሳ በቀለ)፣ Who/Why/What',
      pages: 'ገጽ 99–108',
      sections: [
        {
          heading: '7.1 Talking About Role Models (ስለ አርአያ መናገር)',
          callouts: [
            { type: 'mint', title: 'Role Model ምንድን ነው?', text: 'አርአያ (Role model) ማለት በመልካም ሥራው፣ በትጋቱና በሥነ-ምግባሩ የምንከተለውና የምናደንቀው ሰው ነው (ለምሳሌ እናታችን፣ አባታችን፣ መምህራችን ወይም ቀነኒሳ በቀለ)።' },
            { type: 'blue', title: 'ከመጽሐፉ ንግግር (ገጽ 101)', text: 'Girma: Who is your role model, Yanet? (ያኔት አርአያሽ ማን ነው?) → Yanet: My mother is my role model. She always works hard. (እናቴ ናት። ሁልጊዜ ጠንክራ ትሠራለች።)' }
          ],
          bilingual: [
            { en: 'Role model', am: 'ሮል ሞዴል — አርአያ / መልካም ምሳሌ' },
            { en: 'Hero', am: 'ሂሮ — ጀግና' },
            { en: 'Runner', am: 'ራነር — ሯጭ' },
            { en: 'Teacher', am: 'ቲቸር — መምህር / አስተማሪ' },
            { en: 'Who is your role model?', am: 'ሁ ኢዝ ዩር ሮል ሞዴል? — አርአያህ/ሽ ማን ነው?' },
            { en: 'Why?', am: 'ዋይ? — ለምን?' },
            { en: 'Works hard', am: 'ወርክስ ሃርድ — ጠንክሮ/ራ ይሠራል/ትሠራለች' },
            { en: 'Speaks truth', am: 'ስፒክስ ትሩዝ — እውነት ይናገራል/ትናገራለች' }
          ]
        },
        {
          heading: '7.2 Sounds of Letters c, f, h, r, s, w & Kenenisa Bekele',
          callouts: [
            { type: 'mint', title: 'የመጽሐፉ ቃላት (ገጽ 99–100)', text: 'c → cup (ስኒ), car (መኪና) | f → football (እግር ኳስ), flower (አበባ) | h → hero (ጀግና), hen (ዶሮ) | r → runner (ሯጭ), rat (አይጥ) | s → sun (ፀሐይ), seesaw | w → window (መስኮት)።' },
            { type: 'blue', title: 'ቀነኒሳ በቀለ (ገጽ 103)', text: 'Kenenisa Bekele is an Ethiopian distance runner. (ቀነኒሳ በቀለ የኢትዮጵያ የረጅም ርቀት ሯጭ ነው።)' }
          ]
        }
      ],
      exam: {
        trueFalse: [
          { q: '«Role model» ማለት «አርአያ / መልካም ምሳሌ» ማለት ነው።', answer: true, explanation: 'ትክክል!' },
          { q: '«Hero» ማለት «መስኮት» ማለት ነው።', answer: false, explanation: 'ሐሰት! Hero = ጀግና። መስኮት = Window።' },
          { q: '«Who?» የሚለው ቃል «ማን?» ለማለት ይጠቅማል።', answer: true, explanation: 'ትክክል!' },
          { q: 'ቀነኒሳ በቀለ የኢትዮጵያ ሯጭ (runner) ነው።', answer: true, explanation: 'ትክክል!' },
          { q: '«Why?» ማለት «የት?» ማለት ነው።', answer: false, explanation: 'ሐሰት! Why = ለምን? የት = Where።' }
        ],
        mcq: [
          { q: '«Runner» ማለት በአማርኛ ምንድን ነው?', options: ['መምህር', 'ሯጭ', 'ዶሮ', 'አበባ'], answer: 1, explanation: 'Runner = ሯጭ።' },
          { q: '«Window» የሚለው ቃል በየትኛው ፊደል ይጀምራል?', options: ['s', 'r', 'w', 'h'], answer: 2, explanation: 'W → window (መስኮት)።' },
          { q: '«She always works hard.» ማለት ምንድን ነው?', options: ['ሁልጊዜ ጠንክራ ትሠራለች', 'ሁልጊዜ ትተኛለች', 'እውነት ትናገራለች', 'በሰዓቱ ትመጣለች'], answer: 0, explanation: 'works hard = ጠንክሮ/ራ መሥራት።' },
          { q: '«Hero» ማለት ምንድን ነው?', options: ['ጀግና', 'መኪና', 'ስኒ', 'ፀሐይ'], answer: 0, explanation: 'Hero = ጀግና።' },
          { q: '«Football» የሚጀምረው በምን ፊደል ነው?', options: ['c', 'f', 'h', 'r'], answer: 1, explanation: 'F → football (እግር ኳስ)።' },
          { q: '«Why?» የሚለው ቃል በአማርኛ ምንድን ነው?', options: ['ማን?', 'ምን?', 'ለምን?', 'መቼ?'], answer: 2, explanation: 'Why? = ለምን?' }
        ],
        matching: {
          items: [
            { left: 'Role model', answer: 'ለ', explanation: 'Role model = አርአያ።' },
            { left: 'Hero', answer: 'ሀ', explanation: 'Hero = ጀግና።' },
            { left: 'Runner', answer: 'መ', explanation: 'Runner = ሯጭ።' },
            { left: 'Window', answer: 'ሐ', explanation: 'Window = መስኮት።' },
            { left: 'Cup', answer: 'ሠ', explanation: 'Cup = ስኒ/ዋንጫ።' }
          ],
          choices: [
            { key: 'ሀ', text: 'ጀግና' },
            { key: 'ለ', text: 'አርአያ' },
            { key: 'ሐ', text: 'መስኮት' },
            { key: 'መ', text: 'ሯጭ' },
            { key: 'ሠ', text: 'ስኒ / ዋንጫ' }
          ]
        },
        fillBlank: [
          { q: 'Kenenisa Bekele is an Ethiopian ________. (ሯጭ)', answer: ['runner'], explanation: 'Runner = ሯጭ።' },
          { q: '________ is your role model? (ማን ነው?)', answer: ['who'], explanation: 'Who = ማን።' },
          { q: 'My ________ is my role model. (እናቴ)', answer: ['mother'], explanation: 'Mother = እናት።' },
          { q: '«ጀግና» በእንግሊዝኛ ________ ነው።', answer: ['hero'], explanation: 'Hero = ጀግና።' },
          { q: '«መስኮት» በእንግሊዝኛ ________ ነው።', answer: ['window'], explanation: 'Window = መስኮት።' }
        ],
        conceptual: [
          { q: '«Who is your role model?» ማለት ምን ማለት ነው?', options: ['አርአያህ / አርአያሽ ማን ነው?', 'ስምህ ማን ነው?', 'የት ነው?', 'ስንት ነው?'], answer: 0, explanation: 'Role model = የምንከተለው መልካም ምሳሌ/አርአያ።' },
          { q: '«He always speaks truth.» ማለት ምን ማለት ነው?', options: ['ሁልጊዜ እውነት ይናገራል', 'ሁልጊዜ ይሮጣል', 'ሁልጊዜ ይተኛል', 'መኪና ይነዳል'], answer: 0, explanation: 'speaks truth = እውነት ይናገራል።' },
          { q: '«He always comes on time.» ማለት ምን ማለት ነው?', options: ['ሁልጊዜ ይዘገያል', 'ሁልጊዜ በሰዓቱ ይመጣል', 'ጠዋት ይተኛል', 'በእግር ይሄዳል'], answer: 1, explanation: 'on time = በሰዓቱ።' }
        ]
      }
    },

    /* ================= UNIT 8 ================= */
    {
      id: 'eng-u8',
      number: 8,
      title: 'Unit 8: Caring for Body Parts (የሰውነት ክፍሎችን መንከባከብ)',
      subtitle: 'የሰውነት ክፍሎች (head, eye, ear, nose, hand, leg) እና ንፅህና መጠበቅ',
      pages: 'ገጽ 109–132',
      sections: [
        {
          heading: '8.1 Parts of the Body (የሰውነት ክፍሎች)',
          callouts: [
            { type: 'mint', title: 'ዋና ቃላት (ገጽ 109–110)', text: 'Head (ራስ)፣ Hair (ፀጉር)፣ Eye (ዓይን)፣ Ear (ጆሮ)፣ Nose (አፍንጫ)፣ Mouth (አፍ)፣ Hand (እጅ)፣ Finger (ጣት)፣ Knee (ጉልበት)፣ Leg (እግር)፣ Foot (የእግር መዳፍ)፣ Toe (የእግር ጣት)።' },
            { type: 'blue', title: 'የስሜት ሕዋሳት መዝሙር (ገጽ 113)', text: 'I have two eyes to see (ለማየት ሁለት ዓይኖች) | I have a nose to smell (ለማሽተት አፍንጫ) | I have two ears to hear (ለመስማት ሁለት ጆሮዎች) | I have a tongue to taste (ለመቅመስ ምላስ)።' }
          ],
          bilingual: [
            { en: 'Head', am: 'ሄድ — ራስ' },
            { en: 'Eye', am: 'አይ — ዓይን' },
            { en: 'Ear', am: 'ኢር — ጆሮ' },
            { en: 'Nose', am: 'ኖዝ — አፍንጫ' },
            { en: 'Mouth / Teeth', am: 'ማውዝ / ቲዝ — አፍ / ጥርስ' },
            { en: 'Hand / Finger', am: 'ሃንድ / ፊንገር — እጅ / ጣት' },
            { en: 'Leg / Foot / Toe', am: 'ሌግ / ፉት / ቶው — እግር / የእግር መዳፍ / የእግር ጣት' },
            { en: 'Hair', am: 'ሄር — ፀጉር' }
          ]
        },
        {
          heading: '8.2 Caring for Body Parts (ንፅህናችንን መጠበቅ — ገጽ 112)',
          callouts: [
            { type: 'mint', title: '4 ዋና የንፅህና ዓረፍተ ነገሮች', text: 'We wash our face. (ፊታችንን እንታጠባለን።) | We brush our teeth. (ጥርሳችንን እንቦርሻለን።) | We wash our hands. (እጃችንን እንታጠባለን።) | We comb our hair. (ፀጉራችንን እናበጥራለን።)' }
          ]
        }
      ],
      exam: {
        trueFalse: [
          { q: '«We brush our teeth.» ማለት «ጥርሳችንን እንቦርሻለን» ማለት ነው።', answer: true, explanation: 'ትክክል!' },
          { q: '«Nose» ማለት «ጆሮ» ማለት ነው።', answer: false, explanation: 'ሐሰት! Nose = አፍንጫ። ጆሮ = Ear።' },
          { q: '«Head» ማለት «ራስ» ማለት ነው።', answer: true, explanation: 'ትክክል!' },
          { q: '«We wash our hands.» ማለት «ፀጉራችንን እናበጥራለን» ማለት ነው።', answer: false, explanation: 'ሐሰት! Wash our hands = እጃችንን እንታጠባለን።' },
          { q: '«Two eyes to see» ማለት ለማየት ሁለት ዓይኖች ማለት ነው።', answer: true, explanation: 'ትክክል!' }
        ],
        mcq: [
          { q: '«Ear» ማለት በአማርኛ ምንድን ነው?', options: ['ዓይን', 'ጆሮ', 'አፍንጫ', 'አፍ'], answer: 1, explanation: 'Ear = ጆሮ።' },
          { q: 'ፀጉራችንን ለማበጠር ምን እንላለን?', options: ['We wash our face.', 'We comb our hair.', 'We brush our teeth.', 'We wash our hands.'], answer: 1, explanation: 'comb our hair = ፀጉራችንን እናበጥራለን።' },
          { q: '«Finger» ማለት ምንድን ነው?', options: ['እጅ', 'ጣት', 'ጉልበት', 'እግር'], answer: 1, explanation: 'Finger = ጣት።' },
          { q: 'ለማሽተት (to smell) የምንጠቀመው የሰውነት ክፍል የቱ ነው?', options: ['Eye', 'Nose', 'Ear', 'Knee'], answer: 1, explanation: 'Nose (አፍንጫ) ለማሽተት ያገለግላል።' },
          { q: '«Knee» ማለት ምንድን ነው?', options: ['ጉልበት', 'ራስ', 'አፍ', 'ፀጉር'], answer: 0, explanation: 'Knee = ጉልበት።' },
          { q: 'ለመስማት (to hear) የምንጠቀመው የቱን ነው?', options: ['Ears (ጆሮዎች)', 'Eyes (ዓይኖች)', 'Toes (የእግር ጣቶች)', 'Hair (ፀጉር)'], answer: 0, explanation: 'Ears (ጆሮዎች) ለመስማት ያገለግላሉ።' }
        ],
        matching: {
          items: [
            { left: 'Teeth', answer: 'ለ', explanation: 'ጥርሳችንን እንቦርሻለን (brush our teeth)።' },
            { left: 'Hair', answer: 'ሀ', explanation: 'ፀጉራችንን እናበጥራለን (comb our hair)።' },
            { left: 'Hands', answer: 'መ', explanation: 'እጃችንን እንታጠባለን (wash our hands)።' },
            { left: 'Face', answer: 'ሐ', explanation: 'ፊታችንን እንታጠባለን (wash our face)።' },
            { left: 'Nose', answer: 'ሠ', explanation: 'Nose = አፍንጫ (ለማሽተት)።' }
          ],
          choices: [
            { key: 'ሀ', text: 'comb our hair (ማበጠር)' },
            { key: 'ለ', text: 'brush our teeth (መቦረሽ)' },
            { key: 'ሐ', text: 'wash our face (ፊት መታጠብ)' },
            { key: 'መ', text: 'wash our hands (እጅ መታጠብ)' },
            { key: 'ሠ', text: 'አፍንጫ (to smell)' }
          ]
        },
        fillBlank: [
          { q: 'We ________ our teeth. (ጥርሳችንን እንቦርሻለን።)', answer: ['brush'], explanation: 'brush our teeth.' },
          { q: 'We ________ our hands. (እጃችንን እንታጠባለን።)', answer: ['wash'], explanation: 'wash our hands.' },
          { q: 'We ________ our hair. (ፀጉራችንን እናበጥራለን።)', answer: ['comb'], explanation: 'comb our hair.' },
          { q: 'I have two ________ to see. (ዓይኖች)', answer: ['eyes'], explanation: 'two eyes = ሁለት ዓይኖች።' },
          { q: '«አፍንጫ» በእንግሊዝኛ ________ ነው።', answer: ['nose'], explanation: 'Nose = አፍንጫ።' }
        ],
        conceptual: [
          { q: '«We wash our hands.» ማለት ምን ማለት ነው?', options: ['እጃችንን እንታጠባለን', 'ፊታችንን እንታጠባለን', 'ጥርሳችንን እንቦርሻለን', 'ፀጉራችንን እናበጥራለን'], answer: 0, explanation: 'wash = መታጠብ፣ hands = እጆች።' },
          { q: '«I have a tongue to taste.» ማለት ምን ማለት ነው?', options: ['ለመቅመስ ምላስ አለኝ', 'ለማየት ዓይን አለኝ', 'ለመስማት ጆሮ አለኝ', 'ለማሽተት አፍንጫ አለኝ'], answer: 0, explanation: 'tongue = ምላስ፣ taste = መቅመስ።' },
          { q: 'የሰውነት ክፍሎቻችንን መንከባከብ (Caring for body parts) ለምን ይጠቅማል?', options: ['ጤናማና ንጹህ ሆነን ለማደግ', 'ለመታመም', 'ለመቆሸሽ', 'ምንም ጥቅም የለውም'], answer: 0, explanation: 'ፊታችንን፣ እጃችንን እና ጥርሳችንን ማጽዳት ከበሽታ ይጠብቀናል።' }
        ]
      }
    }
  ]
};

window.G1_SUBJECTS = window.G1_SUBJECTS || {};
window.G1_SUBJECTS.english = englishSubject;
})();
