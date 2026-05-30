const story = document.getElementById("story");
const choices = document.getElementById("choices");

let day = 1;

let favor = {

    jiyoon:30,
    yewon:30,
    yoonyoung:30,
    jiseon:30
};

function updateUI(){

    document.getElementById("day").innerText = day;

    document.getElementById("jiyoonScore")
    .innerText = favor.jiyoon;

    document.getElementById("yewonScore")
    .innerText = favor.yewon;

    document.getElementById("yoonyoungScore")
    .innerText = favor.yoonyoung;

    document.getElementById("jiseonScore")
    .innerText = favor.jiseon;

    document.getElementById("progressBar")
    .style.width = (day * 20) + "%";
}

startDay();

function startDay(){

    updateUI();

    let title = "";

    if(day === 1) title = "🎓 OT";
    if(day === 2) title = "☁️ 공강";
    if(day === 3) title = "📚 중간고사";
    if(day === 4) title = "🎉 축제";
    if(day === 5) title = "☕ 데이트";

    story.innerHTML =
    `
    <h2>${title}</h2>
    오늘은 누구와 시간을 보낼까?
    `;

    choices.innerHTML =

    `
    <button onclick="characterEvent('jiyoon')">
    🌸 지윤
    </button>

    <button onclick="characterEvent('yewon')">
    💖 예원
    </button>

    <button onclick="characterEvent('yoonyoung')">
    😎 윤영
    </button>

    <button onclick="characterEvent('jiseon')">
    ☀️ 지선
    </button>
    `;
}

function characterEvent(name){

    if(day === 1){

        day1(name);
    }

    else if(day === 2){

        day2(name);
    }

    else if(day === 3){

        day3(name);
    }

    else if(day === 4){

        day4(name);
    }

    else{

        dateEvent(name);
    }
}
function day1(name){

    if(name==="jiyoon"){

        story.innerHTML =
        "지윤 : 사람 많아서 조금 긴장되네...";

        choices.innerHTML = `
        <button onclick="result('jiyoon',15)">
        먼저 다가가 인사한다
        </button>

        <button onclick="result('jiyoon',5)">
        옆에 조용히 앉는다
        </button>

        <button onclick="result('jiyoon',-10)">
        다른 자리로 간다
        </button>
        `;
    }

    else if(name==="yewon"){

        story.innerHTML =
        "예원 : 안녕! 혹시 같은 학과야?";

        choices.innerHTML = `
        <button onclick="result('yewon',15)">
        응 맞아 반가워!!
        </button>

        <button onclick="result('yewon',5)">
        응.. 그럼 난 이만
        </button>

        <button onclick="result('yewon',-10)">
        아니 같은 학과 아니야
        </button>
        `;
    }

    else if(name==="yoonyoung"){

        story.innerHTML =
        "윤영 : 신입생! 캠퍼스 구경 같이 다니자!";

        choices.innerHTML = `
        <button onclick="result('yoonyoung',15)">
        같이 캠퍼스를 둘러본다
        </button>

        <button onclick="result('yoonyoung',5)">
        잠깐만 같이 다닌다
        </button>

        <button onclick="result('yoonyoung',-10)">
        혼자 다니겠다고 한다
        </button>
        `;
    }

    else if(name==="jiseon"){

        story.innerHTML =
        "지선 : OT 끝나고 같이 놀러갈까?";

        choices.innerHTML = `
        <button onclick="result('jiseon',15)">
        좋다고 한다
        </button>

        <button onclick="result('jiseon',5)">
        생각해보겠다고 한다
        </button>

        <button onclick="result('jiseon',-10)">
        귀찮다고 한다
        </button>
        `;
    }
}
function day2(name){

    if(name==="jiyoon"){

        story.innerHTML =
        "🌸 지윤 : 도서관 갈 건데 같이 갈래?";

        choices.innerHTML = `
        <button onclick="result('jiyoon',15)">
        같이 도서관에 간다
        </button>

        <button onclick="result('jiyoon',5)">
        다음에 가자고 한다
        </button>

        <button onclick="result('jiyoon',-10)">
        혼자 가라고 한다
        </button>
        `;
    }

    else if(name==="yewon"){

        story.innerHTML =
        "💖 예원 : 피시방 가서 게임할래?";

        choices.innerHTML = `
        <button onclick="result('yewon',15)">
        같이 게임한다
        </button>

        <button onclick="result('yewon',5)">
        구경만 한다
        </button>

        <button onclick="result('yewon',-10)">
        재미없다고 한다
        </button>
        `;
    }

    else if(name==="yoonyoung"){

        story.innerHTML =
        "😎 윤영 : 카페 가서 이야기 할 사람!";

        choices.innerHTML = `
        <button onclick="result('yoonyoung',15)">
        같이 카페에 간다
        </button>

        <button onclick="result('yoonyoung',5)">
        테이크아웃 한다
        </button>

        <button onclick="result('yoonyoung',-10)">
        안 간다고 한다
        </button>
        `;
    }

    else if(name==="jiseon"){

        story.innerHTML =
        "☀️ 지선 : 공강인데 놀자!";

        choices.innerHTML = `
        <button onclick="result('jiseon',15)">
        같이 놀러 간다
        </button>

        <button onclick="result('jiseon',5)">
        잠깐만 만난다
        </button>

        <button onclick="result('jiseon',-10)">
        집에 간다고 한다
        </button>
        `;
    }
}
function day3(name){

    if(name==="jiyoon"){

        story.innerHTML =
        "🌸 지윤 : 시험 너무 떨려...";

        choices.innerHTML = `
        <button onclick="result('jiyoon',15)">
        괜찮다고 응원해준다
        </button>

        <button onclick="result('jiyoon',5)">
        열심히 하라고 한다
        </button>

        <button onclick="result('jiyoon',-10)">
        무시한다
        </button>
        `;
    }

    else if(name==="yewon"){

        story.innerHTML =
        "💖 예원 : 같이 공부할래?";

        choices.innerHTML = `
        <button onclick="result('yewon',15)">
        같이 공부한다
        </button>

        <button onclick="result('yewon',5)">
        조금만 알려달라고 한다
        </button>

        <button onclick="result('yewon',-10)">
        혼자 공부한다고 한다
        </button>
        `;
    }

    else if(name==="yoonyoung"){

        story.innerHTML =
        "😎 윤영 : 시험 끝나면 놀자!";

        choices.innerHTML = `
        <button onclick="result('yoonyoung',15)">
        같이 놀자고 한다
        </button>

        <button onclick="result('yoonyoung',5)">
        생각해본다고 한다
        </button>

        <button onclick="result('yoonyoung',-10)">
        집에 가서 쉰다고 한다
        </button>
        `;
    }

    else if(name==="jiseon"){

        story.innerHTML =
        "☀️ 지선 : 시험 망하면 치킨 먹자!";

        choices.innerHTML = `
        <button onclick="result('jiseon',15)">
        같이 먹자고 한다
        </button>

        <button onclick="result('jiseon',5)">
        고민해본다고 한다
        </button>

        <button onclick="result('jiseon',-10)">
        다이어트 중이라고 한다
        </button>
        `;
    }
}
function day4(name){

    if(name==="jiyoon"){

        story.innerHTML =
        "🌸 지윤 : 축제 사람 너무 많아...";

        choices.innerHTML = `
        <button onclick="result('jiyoon',15)">
        옆에서 같이 다닌다
        </button>

        <button onclick="result('jiyoon',5)">
        잠깐만 같이 있어준다
        </button>

        <button onclick="result('jiyoon',-10)">
        혼자 다니라고 한다
        </button>
        `;
    }

    else if(name==="yewon"){

        story.innerHTML =
        "💖 예원 : 같이 사진 찍자!";

        choices.innerHTML = `
        <button onclick="result('yewon',15)">
        같이 사진을 찍는다
        </button>

        <button onclick="result('yewon',5)">
        한 장만 찍는다
        </button>

        <button onclick="result('yewon',-10)">
        사진 찍기 싫다고 한다
        </button>
        `;
    }

    else if(name==="yoonyoung"){

        story.innerHTML =
        "😎 윤영 : 게임 부스 가자!";

        choices.innerHTML = `
        <button onclick="result('yoonyoung',15)">
        같이 게임한다
        </button>

        <button onclick="result('yoonyoung',5)">
        구경만 한다
        </button>

        <button onclick="result('yoonyoung',-10)">
        재미없다고 한다
        </button>
        `;
    }

    else if(name==="jiseon"){

        story.innerHTML =
        "☀️ 지선 : 불꽃놀이 보러 가자!";

        choices.innerHTML = `
        <button onclick="result('jiseon',15)">
        같이 보러 간다
        </button>

        <button onclick="result('jiseon',5)">
        나중에 보자고 한다
        </button>

        <button onclick="result('jiseon',-10)">
        관심 없다고 한다
        </button>
        `;
    }
}
function result(name, point){

    favor[name] += point;

    if(day < 5){

        day++;

        startDay();
    }
    else{

        dateEvent(name);
    }
}
function dateEvent(name){

    story.innerHTML =
    `
    데이트 장소를 선택하세요!
    `;

    choices.innerHTML =

    `
    <button onclick="dateResult('${name}',65)">
    ☕ 카페
    </button>

    <button onclick="dateResult('${name}',25)">
    🎬 영화관
    </button>

    <button onclick="dateResult('${name}',35)">
    🍜 맛집
    </button>

    <button onclick="dateResult('${name}',45)">
    🌳 산책
    </button>
    `;
}
function dateResult(name, point){

    favor[name] += point;

    ending();
}
function dateResult(name, place){

    let text = "";

    if(place === "cafe"){

        text =
        "즐거운 카페 데이트를 했다!";

        favor[name] += 15;
    }

    if(place === "movie"){

        text =
        "영화를 보며 가까워졌다!";

        favor[name] += 15;
    }

    if(place === "restaurant"){

        text =
        "맛있는 음식을 함께 먹었다!";

        favor[name] += 15;
    }

    if(place === "walk"){

        text =
        "산책하며 많은 이야기를 나눴다!";

        favor[name] += 15;
    }

    updateUI();

    story.innerHTML = text;

    choices.innerHTML =

    `
    <button onclick="ending()">
    엔딩 보기
    </button>
    `;
}
function ending(){

    let bestName = "";
    let bestScore = 0;

    for(let key in favor){

        if(favor[key] > bestScore){

            bestScore = favor[key];
            bestName = key;
        }
    }

    let name = "";

    if(bestName==="jiyoon")
        name="지윤";

    if(bestName==="yewon")
        name="예원";

    if(bestName==="yoonyoung")
        name="윤영";

    if(bestName==="jiseon")
        name="지선";

    let message = "";

    if(bestScore >= 80){

        if(bestName==="jiyoon")
            message="❤️ 연인 엔딩 ❤️<br><br>지윤 : 사실... 오래전부터 좋아했어.";

        if(bestName==="yewon")
            message="❤️ 연인 엔딩 ❤️<br><br>예원 : 나도 같은 마음이야.";

        if(bestName==="yoonyoung")
            message="❤️ 연인 엔딩 ❤️<br><br>윤영 : 이제 친구 말고 연인 하자.";

        if(bestName==="jiseon")
            message="❤️ 연인 엔딩 ❤️<br><br>지선 : 드디어 고백 성공!";
    }

    else if(bestScore >= 60){

        if(bestName==="jiyoon")
            message="💭 짝사랑 엔딩 💭<br><br>지윤 : 오늘부터 너 마음 변할 때까지 기다릴게...";

        if(bestName==="yewon")
            message="💭 짝사랑 엔딩 💭<br><br>예원 : 나는 너가 좋은데... 넌 아닌가봐";

        if(bestName==="yoonyoung")
            message="💭 짝사랑 엔딩 💭<br><br>윤영 : 마음 생기면 연락해 기다릴게";

        if(bestName==="jiseon")
            message="💭 짝사랑 엔딩 💭<br><br>지선 : 아.... 너 좋은데...";
    }

    else{

        message =
        "😭 솔로 엔딩 😭<br><br>이번 학기에도 연애는 실패... 히잉 ㅠㅠ ";
    }

    story.innerHTML = message;

    choices.innerHTML =

    `
    <button onclick="location.reload()">
    🔄 다시 하기
    </button>
    `;
}