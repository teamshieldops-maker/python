"""
Lab 3 — Running real OS commands safely (no shell injection).   ✏️  PRACTICE

subprocess launches real processes (impossible in the browser). The security
lesson: pass an ARGUMENT LIST and leave shell=False (the default), so shell
metacharacters in untrusted input are inert — never parsed by a shell.

YOUR TASK
---------
Implement two functions:

  run_echo(text):
    - Run `echo` with `text` as a SINGLE argument (list form, shell=False).
    - Capture stdout as text and return it stripped of trailing newline.
    - Because it's one argument, "a; rm -rf /" must come back LITERALLY.

  python_version():
    - Shell out to `python3 --version` (list form) and return the version
      string (it may arrive on stdout or stderr depending on the version).

DO NOT use shell=True with an f-string — that's the injection bug this lab
exists to teach. (A commented example is at the bottom for contrast.)

Check your work:   python check.py        (or:  pytest -q)
Stuck?            open  solutions/lab3_subprocess.py
"""
import subprocess  # noqa: F401  (you'll use this)


def run_echo(text):
    """Run `echo <text>` with text as a SINGLE argument (no shell)."""
    # TODO: subprocess.run(["echo", text], capture_output=True, text=True, check=True)
    #       return proc.stdout.strip()
    raise NotImplementedError("Implement run_echo() — see the TASK in this file's docstring.")


def python_version():
    """Shell out to the real interpreter and capture its version string."""
    # TODO: subprocess.run(["python3", "--version"], capture_output=True, text=True)
    #       return (proc.stdout + proc.stderr).strip()
    raise NotImplementedError("Implement python_version() — see the TASK in this file's docstring.")


# For contrast only — DO NOT do this with untrusted input:
#   subprocess.run(f"echo {text}", shell=True)   # ';' , '|', '&&' would execute!


if __name__ == "__main__":
    # The "; rm -rf /" is passed as one literal argument — the shell never sees it.
    print("echo  ->", run_echo("a; rm -rf /"))
    print("which ->", python_version())
