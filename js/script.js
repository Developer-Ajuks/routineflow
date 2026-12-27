// ==========================
// ROUTINEFLOW - CLEAN MAIN SCRIPT
// ==========================

// Show typed text as plain text, never as page code
function safeText(value) {
    const box = document.createElement("div");
    box.textContent = value;
    return box.innerHTML;
}

// ---------- ELEMENTS ----------

const toast = document.getElementById("toast");

const registerBtn = document.getElementById("registerBtn");
const loginBtn = document.getElementById("loginBtn");

const addTaskBtn = document.getElementById("addTaskBtn");
const saveTaskBtn = document.getElementById("saveTaskBtn");

const modal = document.getElementById("taskModal");
const taskList = document.getElementById("taskList");
const taskName = document.getElementById("taskName");
const taskTime = document.getElementById("taskTime");

const displayName = document.getElementById("displayName");

const lightBtn = document.getElementById("lightTheme");
const darkBtn = document.getElementById("darkTheme");

// ==========================
// TOAST
// ==========================

function showToast(message) {
    if (!toast) {
        alert(message);
        return;
    }

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// ==========================
// REGISTER
// ==========================

if (registerBtn) {
    registerBtn.addEventListener("click", () => {

        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (!username || !email || !password) {
            showToast("Please fill all fields.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showToast("Please enter a real email address.");
            return;
        }

        if (password.length < 6) {
            showToast("Password needs at least 6 characters.");
            return;
        }

        localStorage.setItem("username", username);
        localStorage.setItem("email", email);
        localStorage.setItem("password", password);

        showToast("Account Created!");

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1200);
    });
}

// ==========================
// LOGIN
// ==========================

if (loginBtn) {
    loginBtn.addEventListener("click", () => {

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value.trim();

        const savedEmail = localStorage.getItem("email");
        const savedPassword = localStorage.getItem("password");

        if (!email || !password) {
            showToast("Fill all fields.");
            return;
        }

        if (email !== savedEmail || password !== savedPassword) {
            showToast("Invalid Email or Password!");
            return;
        }

        localStorage.setItem("loggedIn", "yes");

        showToast("Login Successful!");

        setTimeout(() => {
            window.location.href = "home.html";
        }, 800);
    });
}

// ==========================
// USERNAME DISPLAY
// ==========================

if (displayName) {
    displayName.textContent = localStorage.getItem("username") || "User";
}

// ==========================
// TASK SYSTEM
// ==========================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks(){

    if(!taskList) return;

    taskList.innerHTML="";

    tasks.sort((a,b)=>a.time.localeCompare(b.time));

    let completed=0;

    tasks.forEach((task,index)=>{

        if(task.completed) completed++;

        const div=document.createElement("div");

        div.className="dashboard-task";

        div.innerHTML=`

        <input
        type="checkbox"
        ${task.completed ? "checked" : ""}
        onchange="toggleTask(${index})">

        <span>${task.time}</span>

        <p class="${task.completed ? "done-task" : ""}">
        ${safeText(task.name)}
        </p>

        <div class="task-buttons">

            <button onclick="editTask(${index})">
            ✏️
            </button>

            <button onclick="deleteTask(${index})">
            🗑
            </button>

        </div>

        `;

        taskList.appendChild(div);

    });

    updateProgress(completed,tasks.length);

}

function toggleTask(index){

    tasks[index].completed=!tasks[index].completed;

    localStorage.setItem("tasks",JSON.stringify(tasks));

    displayTasks();

}

function deleteTask(index){

    if(confirm("Delete this task?")){

        tasks.splice(index,1);

        localStorage.setItem("tasks",JSON.stringify(tasks));

        displayTasks();

    }

}

function editTask(index){

    const newName=prompt("Edit task",tasks[index].name);

    if(newName){

        tasks[index].name=newName;

        localStorage.setItem("tasks",JSON.stringify(tasks));

        displayTasks();

    }

}

function updateProgress(done,total){

    const progress=document.getElementById("progressFill");

    const text=document.getElementById("progressText");

    if(!progress) return;

    let percent=0;

    if(total>0){

        percent=(done/total)*100;

    }

    progress.style.width=percent+"%";

    text.innerHTML=done+" / "+total+" Tasks Completed";

}

// SHOW SAVED TASKS WHEN THE PAGE OPENS
displayTasks();

// OPEN MODAL
if (addTaskBtn) {
    addTaskBtn.addEventListener("click", () => {
        modal.style.display = "flex";
    });
}

// SAVE TASK
if (saveTaskBtn) {
    saveTaskBtn.addEventListener("click", () => {

        const name = taskName.value.trim();
        const time = taskTime.value;

        if (!name || !time) {
            showToast("Please fill all fields.");
            return;
        }

        tasks.push({ name, time });

        localStorage.setItem("tasks", JSON.stringify(tasks));

        displayTasks();

        taskName.value = "";
        taskTime.value = "";

        modal.style.display = "none";

        showToast("Task Added!");
    });
}

// CLOSE MODAL
window.addEventListener("click", (e) => {
    if (modal && e.target === modal) {
        modal.style.display = "none";
    }
});

// ==========================
// THEME SYSTEM (FIXED CLEAN)
// ==========================

function applyTheme(theme) {
    document.body.classList.remove("light-mode", "dark-mode");
    document.body.classList.add(theme + "-mode");
    localStorage.setItem("theme", theme);
}

// LOAD THEME ON START
const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

// BUTTONS
if (lightBtn) {
    lightBtn.addEventListener("click", () => applyTheme("light"));
}

if (darkBtn) {
    darkBtn.addEventListener("click", () => applyTheme("dark"));
}

// =======================
// HOME GREETING
// =======================

const greeting=document.getElementById("greeting");
const liveTime=document.getElementById("liveTime");

if(greeting && liveTime){

function updateClock(){

const now=new Date();

const hour=now.getHours();

let greet="Good Evening";

if(hour<12){

greet="Good Morning";

}
else if(hour<17){

greet="Good Afternoon";

}

greeting.textContent=greet;

liveTime.textContent=now.toLocaleTimeString([],{

hour:"2-digit",

minute:"2-digit"

});

}

updateClock();

setInterval(updateClock,1000);

}

// =======================
// QUICK ACTION SLIDER
// =======================

const quickGrid = document.getElementById("quickGrid");

const leftBtn = document.getElementById("leftBtn");

const rightBtn = document.getElementById("rightBtn");

if (quickGrid) {

    let position = 0;

    function moveCards(step) {
        const max = Math.max(0, quickGrid.scrollWidth - quickGrid.parentElement.clientWidth);
        position = Math.min(max, Math.max(0, position + step));
        quickGrid.style.transform = `translateX(-${position}px)`;
    }

    const cardStep = () => quickGrid.firstElementChild.offsetWidth + 30;

    rightBtn.onclick = () => moveCards(cardStep());
    leftBtn.onclick = () => moveCards(-cardStep());
    window.addEventListener("resize", () => moveCards(0));

}

// ==========================
// CALENDAR SYSTEM
// ==========================

const calendarGrid = document.getElementById("calendarGrid");
const monthYear = document.getElementById("monthYear");
const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");

const selectedDateTitle = document.getElementById("selectedDateTitle");
const eventList = document.getElementById("eventList");
const addCalendarEvent = document.getElementById("addCalendarEvent");

if (
    calendarGrid &&
    monthYear &&
    prevMonth &&
    nextMonth
) {

    let currentDate = new Date();

    let selectedDate = null;

    let calendarEvents =
        JSON.parse(localStorage.getItem("calendarEvents")) || {};


    // ==========================
    // GENERATE CALENDAR
    // ==========================

    function generateCalendar() {

        calendarGrid.innerHTML = "";

        const year = currentDate.getFullYear();

        const month = currentDate.getMonth();

        const firstDay =
            new Date(year, month, 1).getDay();

        const daysInMonth =
            new Date(year, month + 1, 0).getDate();


        const monthName =
            currentDate.toLocaleString("default", {
                month: "long"
            });


        monthYear.textContent =
            `${monthName} ${year}`;


        // Empty spaces before first day

        for (let i = 0; i < firstDay; i++) {

            const emptyCell =
                document.createElement("div");

            emptyCell.className =
                "calendar-cell empty";

            calendarGrid.appendChild(emptyCell);

        }


        // Create days

        for (
            let day = 1;
            day <= daysInMonth;
            day++
        ) {

            const cell =
                document.createElement("div");

            cell.className =
                "calendar-cell";


            cell.innerHTML = `
                <span class="calendar-number">
                    ${day}
                </span>
            `;


            // ==========================
            // TODAY
            // ==========================

            const today = new Date();

            if (
                day === today.getDate() &&
                month === today.getMonth() &&
                year === today.getFullYear()
            ) {

                cell.classList.add("today");

            }


            // ==========================
            // DATE KEY
            // ==========================

            const dateKey =
                `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;


            // ==========================
            // EVENT INDICATOR
            // ==========================

            if (
                calendarEvents[dateKey] &&
                calendarEvents[dateKey].length > 0
            ) {

                cell.classList.add("has-event");

            }


            // ==========================
            // SELECTED DATE
            // ==========================

            if (selectedDate === dateKey) {

                cell.classList.add("selected");

            }


            // ==========================
            // CLICK DATE
            // ==========================

            cell.addEventListener("click", () => {

                selectedDate = dateKey;

                document
                    .querySelectorAll(".calendar-cell")
                    .forEach(item => {

                        item.classList.remove("selected");

                    });


                cell.classList.add("selected");


                showEvents(dateKey);

            });


            calendarGrid.appendChild(cell);

        }

    }


    // ==========================
    // SHOW EVENTS
    // ==========================

    function showEvents(dateKey) {

        if (!selectedDateTitle || !eventList) {
            return;
        }


        const date =
            new Date(dateKey + "T00:00:00");


        selectedDateTitle.textContent =
            date.toLocaleDateString("default", {

                weekday: "long",

                month: "long",

                day: "numeric",

                year: "numeric"

            });


        eventList.innerHTML = "";


        const events =
            calendarEvents[dateKey] || [];


        if (events.length === 0) {

            eventList.innerHTML = `
                <p class="no-events">
                    No events for this day.
                </p>
            `;

            return;

        }


        events.forEach((event, index) => {

            const eventDiv =
                document.createElement("div");

            eventDiv.className =
                "calendar-event";


            eventDiv.innerHTML = `

                <span class="calendar-event-name">
                    ${safeText(event.name)}
                </span>

                <span class="calendar-event-time">
                    ${safeText(event.time)}
                </span>

                <span class="task-buttons">
                    <button class="edit-event" title="Edit">✏️</button>
                    <button class="delete-event" title="Delete">🗑</button>
                </span>

            `;


            eventDiv.querySelector(".edit-event").onclick = () => {
                const name = (prompt("Event name:", event.name) || "").trim();
                if (!name) return;
                const time = askTime(event.time);
                if (!time) return;
                events[index] = { name, time };
                saveEvents(dateKey);
            };

            eventDiv.querySelector(".delete-event").onclick = () => {
                if (!confirm("Delete this event?")) return;
                events.splice(index, 1);
                saveEvents(dateKey);
            };

            eventList.appendChild(eventDiv);

        });

    }


    function askTime(current) {
        let value = prompt("Enter time (example: 17:00):", current || "");
        while (value !== null) {
            const match = value.trim().match(/^([01]?\d|2[0-3]):([0-5]\d)$/);
            if (match) return match[1].padStart(2, "0") + ":" + match[2];
            value = prompt("That isn't a time. Use 24-hour HH:MM, like 17:00:", value);
        }
        return null;
    }

    function saveEvents(dateKey) {
        (calendarEvents[dateKey] || []).sort((a, b) => a.time.localeCompare(b.time));
        localStorage.setItem("calendarEvents", JSON.stringify(calendarEvents));
        generateCalendar();
        showEvents(dateKey);
    }

    // ==========================
    // ADD EVENT
    // ==========================

    if (addCalendarEvent) {

        addCalendarEvent.addEventListener(
            "click",
            () => {

                if (!selectedDate) {

                    alert(
                        "Please select a date first."
                    );

                    return;

                }


                const eventName =
                    prompt("Enter event name:");


                if (!eventName) {
                    return;
                }


                const eventTime = askTime();

                if (!eventTime) {
                    return;
                }


                if (!calendarEvents[selectedDate]) {

                    calendarEvents[selectedDate] = [];

                }


                calendarEvents[selectedDate].push({

                    name: eventName,

                    time: eventTime

                });


                saveEvents(selectedDate);

            }
        );

    }


    // ==========================
    // PREVIOUS MONTH
    // ==========================

    prevMonth.addEventListener(
        "click",
        () => {

            currentDate.setDate(1);

            currentDate.setMonth(
                currentDate.getMonth() - 1
            );

            selectedDate = null;

            generateCalendar();


            if (selectedDateTitle) {

                selectedDateTitle.textContent =
                    "Select a date";

            }


            if (eventList) {

                eventList.innerHTML = `
                    <p class="no-events">
                        Click a date to see its events.
                    </p>
                `;

            }

        }
    );


    // ==========================
    // NEXT MONTH
    // ==========================

    nextMonth.addEventListener(
        "click",
        () => {

            currentDate.setDate(1);

            currentDate.setMonth(
                currentDate.getMonth() + 1
            );

            selectedDate = null;

            generateCalendar();


            if (selectedDateTitle) {

                selectedDateTitle.textContent =
                    "Select a date";

            }


            if (eventList) {

                eventList.innerHTML = `
                    <p class="no-events">
                        Click a date to see its events.
                    </p>
                `;

            }

        }
    );


    // ==========================
    // START CALENDAR
    // ==========================

    generateCalendar();

}

// ==========================
// GREETING, DAY NAME, ENTER KEY, LOG OUT
// ==========================

const dashGreeting = document.getElementById("dashGreeting");
if (dashGreeting) {
    const h = new Date().getHours();
    dashGreeting.textContent = h < 12 ? "Good Morning" : h < 17 ? "Good Afternoon" : "Good Evening";
}

const todayName = document.getElementById("todayName");
if (todayName) {
    todayName.textContent = new Date().toLocaleDateString("en-US", { weekday: "long" });
}

[[registerBtn, ["username", "email", "password"]], [loginBtn, ["loginEmail", "loginPassword"]]]
    .forEach(([button, ids]) => {
        if (!button) return;
        ids.forEach(id => document.getElementById(id).addEventListener("keydown", e => {
            if (e.key === "Enter") button.click();
        }));
    });

document.querySelectorAll(".logout-link").forEach(link => {
    link.addEventListener("click", () => localStorage.removeItem("loggedIn"));
});
