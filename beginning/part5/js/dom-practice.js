
function addSection(titleText) {
  const h2 = document.createElement("h2");
  h2.textContent = titleText;

  const wrap = document.createElement("div");
  wrap.style.margin = "12px 0";

  document.body.appendChild(h2);
  document.body.appendChild(wrap);
  return wrap;
}

document.addEventListener("DOMContentLoaded", () => {
  const h1 = document.createElement("h1");
  h1.textContent = "Assignment 07 — Part 5: Event Model";
  h1.style.fontFamily = "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif";
  document.body.appendChild(h1);
  const styleBtn = (btn) => {
    btn.style.padding = "8px 12px";
    btn.style.borderRadius = "8px";
    btn.style.border = "1px solid #e5e7eb";
    btn.style.background = "#fff";
    btn.style.cursor = "pointer";
    btn.style.marginRight = "8px";
  };
  const sec1 = addSection("Step 1 — Old-school HTML attribute `onclick`");
  const btnAttr = document.createElement("button");
  btnAttr.textContent = "Click Me (attribute)";
  styleBtn(btnAttr);
  btnAttr.setAttribute("onclick", "alert('I have been clicked')");
  sec1.appendChild(btnAttr);
  const sec2 = addSection("Step 2 — DOM element method (.onclick)");
  const btnOnclick = document.createElement("button");
  btnOnclick.id = "btn-onclick-prop";
  btnOnclick.textContent = "Click Me (.onclick)";
  styleBtn(btnOnclick);
  sec2.appendChild(btnOnclick);
  document.getElementById("btn-onclick-prop").onclick = function () {
    alert("I have been clicked");
  };
  const sec3 = addSection("Step 3 — addEventListener (user-defined function)");
  const btnListenerUserFn = document.createElement("button");
  btnListenerUserFn.id = "btn-listener-userfn";
  btnListenerUserFn.textContent = "Click Me (addEventListener, user fn)";
  styleBtn(btnListenerUserFn);
  sec3.appendChild(btnListenerUserFn);

  function userDefinedHandler() {
    alert("I have been clicked");
  }
  btnListenerUserFn.addEventListener("click", userDefinedHandler);

  const sec4 = addSection("Step 4 — addEventListener (inline callback)");
  const btnListenerInline = document.createElement("button");
  btnListenerInline.id = "btn-listener-inline";
  btnListenerInline.textContent = "Click Me (addEventListener, inline)";
  styleBtn(btnListenerInline);
  sec4.appendChild(btnListenerInline);

  btnListenerInline.addEventListener("click", function () {
    alert("I have been clicked");
  });
  const note = document.createElement("p");
  note.textContent = "Step 5: This script is loaded in the <head> and wired via DOMContentLoaded.";
  note.style.fontFamily = "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif";
  note.style.color = "#6b7280";
  document.body.appendChild(note);
});
