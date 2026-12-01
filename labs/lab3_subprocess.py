"""
Lab 3 — Running real OS commands safely (no shell injection).

subprocess launches real processes (impossible in the browser). The security
lesson: pass an ARGUMENT LIST and leave shell=False (the default), so shell
metacharacters in untrusted input are inert — not parsed by a shell.
"""
import subprocess


def run_echo(text):
    """Run `echo <text>` with text as a SINGLE argument (no shell)."""
    proc = subprocess.run(["echo", text], capture_output=True, text=True, check=True)
    return proc.stdout.strip()


def python_version():
    """Shell out to the real interpreter and capture its version."""
    proc = subprocess.run(["python3", "--version"], capture_output=True, text=True)
    return (proc.stdout + proc.stderr).strip()


# For contrast only — DO NOT do this with untrusted input:
#   subprocess.run(f"echo {text}", shell=True)   # ';' , '|', '&&' would execute!


if __name__ == "__main__":
    # The "; rm -rf /" is passed as one literal argument — the shell never sees it.
    print("echo  ->", run_echo("a; rm -rf /"))
    print("which ->", python_version())
