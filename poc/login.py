"""Run this yourself in a terminal. Prompts for the password (hidden), logs in,
and saves ONLY the session cookies to ~/.config/reef-zlements-icp/cookies.json (chmod 600).
The password is never written to disk."""
import asyncio, getpass
import ze_client as ze

async def main():
    user = input("Email: ").strip()
    pw = getpass.getpass("Password: ")
    async with ze.make_session(use_saved_cookies=False) as s:
        await ze.login(s, user, pw)
        ze.save_cookies(s)
        print("Logged in OK. Cookies saved to", ze.COOKIE_FILE)

asyncio.run(main())
