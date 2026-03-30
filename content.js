function hideReposts() {
  document.querySelectorAll("article").forEach((tweet) => {
    // Look for repost indicator
    const context = tweet.querySelector('[data-testid="socialContext"]');

    if (context && context.innerText.toLowerCase().includes("repost")) {
      tweet.remove();
    }
  });
}

// Run once
hideReposts();

// Keep running as new tweets load
new MutationObserver(hideReposts).observe(document.body, {
  childList: true,
  subtree: true,
});
