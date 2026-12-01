"""Create the first Velvet Bloom Studio user.

Usage (from the backend folder, with the virtual environment active):

    python create_admin.py
    python create_admin.py --role admin
"""
import argparse
import getpass
import re
import sys

from app import create_app, db
from app.models import User
from app.security import hash_password

EMAIL_PATTERN = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
MIN_PASSWORD_LENGTH = 10


def parse_args():
    parser = argparse.ArgumentParser(description="Create a Velvet Bloom Studio user.")
    parser.add_argument("--role", choices=["owner", "admin", "staff"], default="owner")
    return parser.parse_args()


def prompt_password():
    while True:
        password = getpass.getpass("Password (min 10 characters): ")
        if len(password) < MIN_PASSWORD_LENGTH:
            print(f"Password must be at least {MIN_PASSWORD_LENGTH} characters.")
            continue
        if password != getpass.getpass("Confirm password: "):
            print("Passwords do not match. Try again.")
            continue
        return password


def main():
    args = parse_args()
    app = create_app()

    with app.app_context():
        db.create_all()

        email = input("Email: ").strip().lower()
        if not EMAIL_PATTERN.match(email):
            print("Invalid email address.")
            sys.exit(1)

        if User.query.filter_by(email=email).first():
            print("A user with this email already exists.")
            sys.exit(1)

        full_name = input("Full name: ").strip()
        if not full_name:
            print("Full name is required.")
            sys.exit(1)

        password = prompt_password()

        user = User(
            email=email,
            full_name=full_name,
            password_hash=hash_password(password),
            role=args.role,
            is_active=True,
        )
        db.session.add(user)
        db.session.commit()
        print(f"{args.role.capitalize()} account created for {email}.")


if __name__ == "__main__":
    main()
