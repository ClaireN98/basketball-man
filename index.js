console.log("hello claire :)")

const BounceDown = function (myBall) {
    myBall.className = "low"
}

const BounceUp = function (myBall) {
    myBall.className = "high"
}

const Bounce = function () {
    const myBall = document.getElementById("ball")
    if (myBall.className == "low") {
        BounceUp(myBall)
        return
    }

    BounceDown(myBall)
}

const waitForTimeout = async function (timeout) {
    await new Promise(res => setTimeout(res, timeout))
}

// executeFnAfterTimeout will waitForTimeout until {{timeout}} seconds has passed, then execute fn
const executeFnAfterTimeout = async function(fn, timeout) {
    // get the current datetime, store it in targetTime
    var targetTime = new Date()
    // set the seconds of the target datetime to be {{timeout}} more
    targetTime.setSeconds(targetTime.getSeconds() + timeout)

    // while the current datetime is less than the target datetime
    while ((new Date()).getSeconds() < targetTime.getSeconds()) {
        await waitForTimeout(100)
        // do nothing
        continue
    }

    // execute the function passed
    fn()
}

// executeFnOnInterval will repeatedly waitForTimeout {{timeout}} seconds then execute fn
const executeFnOnInterval = async function(fn, timeout) {
    // while the condition true evaluates to true (always)
    while (true) {
        // execute executeFnAfterTimeout, passing the function and timeout
        await executeFnAfterTimeout(fn, timeout)
    }
}

const onLoad = function () {
    // setInterval(Bounce, 1000)

    executeFnOnInterval(Bounce, 1)
}

window.addEventListener("load", onLoad)


const Lower = function (myElbow) {
    myElbow.className = "elbowlow"
}

const Raise = function (myElbow) {
    myElbow.className = "elbowhigh"
}

const Hit = function () {
    const myBall = document.getElementById("ball")
    const myElbow = document.getElementById("rightelbow")
    if (myBall.className == "high") {
        Raise(myElbow)
    } else {
        Lower(myElbow)
    }
}
