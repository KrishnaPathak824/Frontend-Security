# postMessage XSS(Web messaging)

The window.postMessage method is commonly used for secure cross-origin communication between windows, frames, or iframes. However, if not implemented carefully, it can lead to Cross-Site Scripting (XSS) vulnerabilities, allowing attackers to inject malicious scripts that execute in the context of the vulnerable page.

[postMessage Docs](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage)

---

## Steps for implementing postMessage XSS

---

### 1. Created a parent window and included an iframe of the child window.

Included a button that has sendMessagetoIframe function to be executed onClick which the parent window sends a message to an iframe using postMessage to a all origin which is indicated by wildcard(\*).

![altText](/materials/Task1/Step4.png)

![altText](/materials/Task1/Step4.png)

`iframe.contentWindow.postMessage(message, targetOrigin);`

---

### 2. Created a child window and included an event listener on the message recieving from the postMessage.

The event listener on message creates p tag element and the message is included in p tag and appends the p tag in the document.

![altText](/materials/Task1/Step5.png)

While clicking the button on the parent window the message is displayed inside the child window.

![altText](/materials/Task1/Step2.png)

---

#### Vulnerability issue:

**If the receiving window does not validate the origin of incoming messages, or does not sanitize the message content before injecting it into the DOM, an attacker can send crafted HTML or script via postMessage and cause an XSS attack.**

---

### 3. Used DOM manipulation to send malicious string from the parent.

- The parent sends a malicious string containing an img tag with an onerror handler that runs JavaScript (alert()).

- The child receives the message and blindly injects the data into the DOM using innerHTML.

- The browser parses the HTML string and executes the embedded onerror JavaScript, triggering an XSS alert.

![altText](/materials/Task1/Step3.png)

In this way, an attacker controlling the parent page or a malicious origin can inject Javascript into the child page.

---

### The XSS attack can be resolved by validating origin of messages and avoiding the insertion of HTML in the DOM.

![altText](/materials/Task1/Step6.png)

postMessage is powerful but dangerous if messages are accepted blindly.
event.origin needs to match expected origins.

---
