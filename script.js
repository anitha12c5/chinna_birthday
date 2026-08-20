/* =====================================================
   STARS
===================================================== */

const starsContainer =
    document.getElementById("stars");

for (let i = 0; i < 180; i++) {

    const star =
        document.createElement("div");

    star.className = "star";

    star.style.left =
        Math.random() * 100 + "%";

    star.style.top =
        Math.random() * 100 + "%";

    star.style.animationDelay =
        Math.random() * 4 + "s";

    star.style.opacity =
        Math.random();

    starsContainer.appendChild(star);
}


/* =====================================================
   ELEMENTS
===================================================== */

const intro =
    document.getElementById("intro");

const story =
    document.getElementById("story");

const cakeScreen =
    document.getElementById("cakeScreen");

const birthday =
    document.getElementById("birthday");

const startBtn =
    document.getElementById("startBtn");

const nextBtn =
    document.getElementById("nextBtn");

const storyIcon =
    document.getElementById("storyIcon");

const storyTitle =
    document.getElementById("storyTitle");

const storyText =
    document.getElementById("storyText");

const storyCounter =
    document.getElementById("storyCounter");

const micBtn =
    document.getElementById("micBtn");

const micIcon =
    document.getElementById("micIcon");

const micTitle =
    document.getElementById("micTitle");

const micMessage =
    document.getElementById("micMessage");

const soundBar =
    document.getElementById("soundBar");

const music =
    document.getElementById("birthdayMusic");

const musicBtn =
    document.getElementById("musicBtn");


/* =====================================================
   STORY
===================================================== */

const stories = [

    {
        icon: "🎮",

        title: "It started with a game...",

        text:
`Who would've thought that a random game
would introduce me to someone who would
eventually become such an important friend?

BUT i haven't forgot the day where you bought
A friend to fight with me ..but its ok because
Of her we eventually became good friends

At first you were simply someone who i hate(I AM SORRY for that)

I never imagined that you would be the one who i can't lose`
    },

    {
        icon: "🦋",

        title: "Somewhere along the way...",

        text:
`We played.
We talked.
We joked.
We shared random moments.

And somewhere along the way,
you stopped feeling like just an online friend.

You became someone
I genuinely looked forward to talking to.`
    },

    {
        icon: "🌙",

        title: "You stayed...",

        text:
`There were moments when I wasn't doing great.

Moments when my confidence was low.
And somehow,
you were there.
when I about to giveup on mylife.

You encouraged me.
You boosted my confidence.
You reminded me that I could keep going.

Sometimes you didn't even need
to say something special.

Simply staying was enough.`
    },

    {
        icon: "✨",

        title: "I know I haven't always been easy...",

        text:
`I've been rude sometimes.

I've had bad days.

There were moments when
you had every reason to get angry.

But you never let those moments
become bigger than our friendship.

You simply stayed the same friend.

And honestly...

Thank you for that.`
    },

    {
        icon: "🌌",

        title: "That's what makes this special...",

        text:
`We may have met through a screen.

But friendship isn't always measured
by how long you've known someone.

Sometimes it's measured by
how someone makes you feel
when life becomes a little heavy.

And you made those moments
a little lighter.`
    },

    {
        icon: "🌱",

        title: "For the life waiting ahead of you...",

        text:
`I hope you receive every bit of love
you deserve from your family.

I hope your home is filled with laughter.

I hope your heart is filled with peace.

I hope you find people who respect you,
support you and genuinely care about you.
I wish who ever make you sad by calling with names will rotten hell.

And I hope you achieve
every dream you quietly carry.`
    },

    {
        icon: "🦋",

        title: "Maybe someday...",

        text:
`Maybe someday the two people
who first met inside a Free Fire match
will finally meet outside the screen.
(I know it's not gonna happen but just a hope..)

Maybe we'll laugh about how strange it is
that a random game started a friendship
like this.

Until that day...

I'm simply grateful
that a random game brought you
into my life.`
    }

];


let currentStory = 0;


/* =====================================================
   DISPLAY STORY
===================================================== */

function displayStory() {

    const item =
        stories[currentStory];

    storyIcon.textContent =
        item.icon;

    storyTitle.textContent =
        item.title;

    storyText.textContent =
        item.text;

    storyCounter.textContent =
        `${currentStory + 1} / ${stories.length}`;

    if (
        currentStory ===
        stories.length - 1
    ) {

        nextBtn.textContent =
            "One More Surprise... 🎂";

    } else {

        nextBtn.textContent =
            "Continue ✨";
    }


    /* restart animation */

    const card =
        document.querySelector(".story-card");

    card.style.animation = "none";

    void card.offsetWidth;

    card.style.animation =
        "cardIn 1s ease";
}


/* =====================================================
   START
===================================================== */

startBtn.addEventListener(
    "click",
    () => {

        music.volume = 0.35;

        music.play()
            .then(() => {

                musicBtn.textContent =
                    "🔊";

            })
            .catch(() => {

                console.log(
                    "Music waiting for permission"
                );

            });


        intro.classList.remove("active");

        setTimeout(() => {

            story.classList.add("active");

            displayStory();

            startButterflies();

            startFireflies();

        }, 700);

    }
);


/* =====================================================
   NEXT STORY
===================================================== */

nextBtn.addEventListener(
    "click",
    () => {

        currentStory++;

        if (
            currentStory <
            stories.length
        ) {

            displayStory();

        } else {

            story.classList.remove("active");

            setTimeout(() => {

                cakeScreen.classList.add("active");

            }, 700);

        }

    }
);


/* =====================================================
   MUSIC
===================================================== */

musicBtn.addEventListener(
    "click",
    () => {

        if (music.paused) {

            music.play();

            musicBtn.textContent =
                "🔊";

        } else {

            music.pause();

            musicBtn.textContent =
                "🎵";
        }

    }
);


/* =====================================================
   MICROPHONE
===================================================== */

let audioContext;
let analyser;
let microphone;
let dataArray;

let listening = false;

let blown = false;


/* =====================================================
   START MICROPHONE
===================================================== */

micBtn.addEventListener(
    "click",
    startMicrophone
);


async function startMicrophone() {

    if (listening)
        return;

    try {

        const stream =
            await navigator.mediaDevices
                .getUserMedia({
                    audio: true
                });


        audioContext =
            new (
                window.AudioContext ||
                window.webkitAudioContext
            )();


        analyser =
            audioContext.createAnalyser();


        analyser.fftSize = 512;


        microphone =
            audioContext
                .createMediaStreamSource(
                    stream
                );


        microphone.connect(
            analyser
        );


        dataArray =
            new Uint8Array(
                analyser.fftSize
            );


        listening = true;


        micBtn.textContent =
            "🎤 Listening... Blow!";

        micTitle.textContent =
            "Now blow toward your phone 💨";

        micMessage.innerHTML =
            "Blow gently but clearly toward the microphone.<br>Watch the sound meter!";

        micIcon.classList.add(
            "listening"
        );


        detectBlow();


    } catch (error) {

        console.error(error);

        micTitle.textContent =
            "Microphone permission needed";

        micMessage.innerHTML =
            "Please allow microphone access in your browser and try again.";

        micBtn.textContent =
            "🎤 Try Again";

    }

}


/* =====================================================
   DETECT BLOW
===================================================== */

let strongSoundFrames = 0;


function detectBlow() {

    if (!listening || blown)
        return;


    analyser.getByteTimeDomainData(
        dataArray
    );


    let sum = 0;


    for (
        let i = 0;
        i < dataArray.length;
        i++
    ) {

        const value =
            (dataArray[i] - 128) / 128;

        sum += value * value;

    }


    const rms =
        Math.sqrt(
            sum / dataArray.length
        );


    const volume =
        Math.min(
            100,
            rms * 500
        );


    soundBar.style.width =
        volume + "%";


    /*
       Blow detection.

       We require several strong frames
       rather than one loud sound so that
       accidental taps are less likely
       to trigger it.
    */

    if (rms > 0.12) {

        strongSoundFrames++;

    } else {

        strongSoundFrames = 0;

    }


    if (
        strongSoundFrames >= 5
    ) {

        blowCandles();

        return;

    }


    requestAnimationFrame(
        detectBlow
    );

}


/* =====================================================
   BLOW CANDLES
===================================================== */

function blowCandles() {

    if (blown)
        return;

    blown = true;

    listening = false;


    const flames =
        document.querySelectorAll(
            ".flame"
        );


    flames.forEach(
        (flame, index) => {

            setTimeout(
                () => {

                    flame.classList.add(
                        "off"
                    );

                },
                index * 250
            );

        }
    );


    micIcon.textContent =
        "💨";

    micTitle.textContent =
        "You did it! ✨";

    micMessage.textContent =
        "Wait for it...";


    soundBar.style.width =
        "100%";


    createMassiveSparkles();


    setTimeout(
        showBirthday,
        1800
    );

}


/* =====================================================
   BIRTHDAY REVEAL
===================================================== */

function showBirthday() {

    cakeScreen.classList.remove(
        "active"
    );


    setTimeout(
        () => {

            birthday.classList.add(
                "active"
            );


            createMassiveSparkles();

            startButterflies();

            startFireflies();

            createFireworks();

        },
        700
    );

}


/* =====================================================
   BUTTERFLIES
===================================================== */

function startButterflies() {

    setInterval(
        () => {

            const butterfly =
                document.createElement(
                    "div"
                );

            butterfly.textContent =
                "🦋";

            butterfly.style.position =
                "fixed";

            butterfly.style.left =
                Math.random() * 100 +
                "vw";

            butterfly.style.bottom =
                "-30px";

            butterfly.style.fontSize =
                15 +
                Math.random() * 20 +
                "px";

            butterfly.style.zIndex =
                "5";

            butterfly.style.pointerEvents =
                "none";

            const duration =
                7 +
                Math.random() * 7;

            butterfly.style.animation =
                `butterflyFlight ${duration}s linear forwards`;

            document.body.appendChild(
                butterfly
            );


            setTimeout(
                () => {

                    butterfly.remove();

                },
                duration * 1000
            );

        },
        1000
    );

}


/* ================= BUTTERFLY CSS ================= */

const butterflyStyle =
document.createElement("style");

butterflyStyle.innerHTML = `

@keyframes butterflyFlight {

    0% {

        opacity: 0;

        transform:
            translate(0,0)
            rotate(-10deg)
            scale(.5);

    }

    15% {

        opacity: .9;

    }

    50% {

        transform:
            translate(50px,-50vh)
            rotate(12deg)
            scale(1);

    }

    85% {

        opacity: .8;

    }

    100% {

        opacity: 0;

        transform:
            translate(-40px,-110vh)
            rotate(-10deg)
            scale(.7);

    }

}

`;

document.head.appendChild(
    butterflyStyle
);


/* =====================================================
   SPARKLES
===================================================== */

function createMassiveSparkles() {

    for (
        let i = 0;
        i < 120;
        i++
    ) {

        setTimeout(
            () => {

                const sparkle =
                    document.createElement(
                        "div"
                    );

                sparkle.textContent =
                    Math.random() > .5
                        ? "✦"
                        : "✧";

                sparkle.style.position =
                    "fixed";

                sparkle.style.left =
                    Math.random() * 100 +
                    "vw";

                sparkle.style.top =
                    Math.random() * 100 +
                    "vh";

                sparkle.style.fontSize =
                    10 +
                    Math.random() * 20 +
                    "px";

                sparkle.style.color =
                    "white";

                sparkle.style.zIndex =
                    "20";

                sparkle.style.pointerEvents =
                    "none";

                sparkle.style.animation =
                    "sparkleAnimation 2s ease-out forwards";

                document.body.appendChild(
                    sparkle
                );


                setTimeout(
                    () => {

                        sparkle.remove();

                    },
                    2000
                );

            },
            i * 20
        );

    }

}


/* ================= SPARKLE CSS ================= */

const sparkleStyle =
document.createElement("style");

sparkleStyle.innerHTML = `

@keyframes sparkleAnimation {

    0% {

        opacity: 0;

        transform:
            scale(.2)
            rotate(0deg);

    }

    40% {

        opacity: 1;

        transform:
            scale(1.4)
            rotate(90deg);

    }

    100% {

        opacity: 0;

        transform:
            scale(.1)
            rotate(180deg);

    }

}

`;

document.head.appendChild(
    sparkleStyle
);


/* =====================================================
   FIREFLIES
===================================================== */

function startFireflies() {

    setInterval(
        () => {

            const firefly =
                document.createElement(
                    "div"
                );

            firefly.className =
                "firefly";

            firefly.style.left =
                Math.random() * 100 +
                "vw";

            firefly.style.top =
                70 +
                Math.random() * 30 +
                "vh";

            document.body.appendChild(
                firefly
            );


            setTimeout(
                () => {

                    firefly.remove();

                },
                5000
            );

        },
        500
    );

}


/* =====================================================
   FIREWORKS
===================================================== */

function createFireworks() {

    const container =
        document.getElementById(
            "fireworks"
        );


    for (
        let i = 0;
        i < 12;
        i++
    ) {

        const firework =
            document.createElement(
                "div"
            );

        firework.style.position =
            "absolute";

        firework.style.left =
            Math.random() * 90 +
            "%";

        firework.style.top =
            Math.random() * 80 +
            "%";

        firework.style.width =
            "5px";

        firework.style.height =
            "5px";

        firework.style.borderRadius =
            "50%";

        firework.style.background =
            "white";

        firework.style.boxShadow = `

            0 -70px 0 white,
            0 70px 0 white,

            70px 0 0 #aaa0ff,
            -70px 0 0 #aaa0ff,

            50px 50px 0 white,
            -50px -50px 0 white,

            50px -50px 0 #b9afff,
            -50px 50px 0 #b9afff

        `;

        firework.style.animation =
            "fireworkAnimation 2s infinite";

        firework.style.animationDelay =
            Math.random() * 2 +
            "s";

        container.appendChild(
            firework
        );

    }

}


/* ================= FIREWORK CSS ================= */

const fireworkStyle =
document.createElement("style");

fireworkStyle.innerHTML = `

@keyframes fireworkAnimation {

    0% {

        opacity: 0;

        transform:
            scale(.1);

    }

    50% {

        opacity: 1;

        transform:
            scale(1);

    }

    100% {

        opacity: 0;

        transform:
            scale(1.4);

    }

}

`;

document.head.appendChild(
    fireworkStyle
);