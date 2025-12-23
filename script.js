function bookNow() {
    const message = encodeURIComponent(
        "Hi, I want to know more about your service"
    );

    window.open(
        "https://www.facebook.com/profile.php?id=61585305160422" + message,
        "_blank"
    );
}
