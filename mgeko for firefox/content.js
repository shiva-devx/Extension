console.log("MGEKO Extension Active");


// position where we want to add the button
function findLinkDiv() {
    const selectors = [".links",".novel-info",  ".header-stats"];
    for (const selector of selectors) {
        const navLinks = document.querySelector(selector);
        if (navLinks) return navLinks;
    }
    return null;
}

function getChapterContainer() {
    const selectors = ["#chapters", ".tab-pane", ".novel-body"];
    for (const selector of selectors) {
        const container = document.querySelector(selector);
        if (container) return container;
    }
    return null;
}

function getLatestChapterUrl() {
    const container = getChapterContainer();
    if (!container) return null;

 
    container.classList.add('_on');

    const selectors = [".chapter-list-item a", ".chapter-list a", "li.item a"];

    for (const selector of selectors) {
        const link = container.querySelector(selector);
        if (link && link.href && link.href !== window.location.href) {
            return link.href;
        }
    }
    return null;
}

function createLatestBtn(url) {
    if (document.getElementById("readLatestChapterBtn")) return null;

    const anchor = document.createElement('a');
    anchor.id = "readLatestChapterBtn";
    anchor.href = url;
    anchor.innerHTML = "⚡ Read Latest";
    
    Object.assign(anchor.style, {
        display: "inline-block",
        marginRight: "10px",
        padding: "10px 10px",
        borderRadius: "5px",
        backgroundColor: "#1a73e8",
        color: "white",
        textDecoration: "none",
        fontSize: "14px",
        fontWeight: "bold",
        // transition: "all 0.3s ease",
        // boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
    });

    

    // --- Hover Effects ---
    // anchor.onmouseover = () => {
    //     anchor.style.backgroundColor = "#1557b0";
    //     anchor.style.transform = "translateY(-1px)";
    //     anchor.style.boxShadow = "0 4px 8px rgba(0,0,0,0.3)";
    // };

    // anchor.onmouseout = () => {
    //     anchor.style.backgroundColor = "#1a73e8";
    //     anchor.style.transform = "translateY(0)";
    //     anchor.style.boxShadow = "0 2px 4px rgba(0,0,0,0.2)";
    // };

    return anchor;
}

function inject() {
    const targetDiv = findLinkDiv();
    const latestUrl = getLatestChapterUrl();

    // Only inject if we found both the place to put it AND a valid link
    if (targetDiv && latestUrl && latestUrl !== "#") {
        const btn = createLatestBtn(latestUrl);
        if (btn) {
            targetDiv.prepend(btn);
            console.log("Button Injected Successfully: ", latestUrl);
            
            // Once the button is successfully placed, we stop observing to save resources
            observer.disconnect();
        }
    }
}

const observer = new MutationObserver(() => {
    inject();
});

// Function to start the observer safely
function startObserver() {
    if (document.body) {
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
        inject(); // Initial attempt
    } else {
        // If body isn't ready, wait 10ms and try again
        setTimeout(startObserver, 10);
    }
}

// Start the process
startObserver();