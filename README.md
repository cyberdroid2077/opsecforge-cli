# opsecforge-cli

> Privacy-first developer tools — right in your terminal.

`opsecforge-cli` is a lightweight, zero-tracking CLI for common developer utilities. All operations run **locally** — no data is ever sent to any server.

## Install

```bash
npm install -g opsecforge-cli
```

Or via npx (no install required):

```bash
npx opsecforge-cli uuid
```

## Commands

### `opsecforge uuid`
Generate cryptographically secure UUID v4 identifiers.

```bash
opsecforge uuid                  # Generate 1 UUID
opsecforge uuid -c 10             # Generate 10 UUIDs
opsecforge uuid --open            # Open web tool in browser
```

### `opsecforge hash <text>`
Generate cryptographic hashes (SHA-256, SHA-512, MD5).

```bash
opsecforge hash "my secret"                  # SHA-256
opsecforge hash "my secret" -a sha512         # SHA-512
opsecforge hash "my secret" -a md5             # MD5
opsecforge hash "my secret" --open             # Open web tool
```

### `opsecforge password`
Generate a secure random password.

```bash
opsecforge password                 # 24-char password
opsecforge password -l 32          # 32-char password
opsecforge password --open         # Open web tool
```

### `opsecforge base64 <text>`
Encode or decode Base64 strings.

```bash
opsecforge base64 "hello"          # Encode → aGVsbG8=
opsecforge base64 "aGVsbG8=" -d    # Decode → hello
opsecforge base64 "hello" --open   # Open web tool
```

### `opsecforge url <text>`
URL encode or decode a string.

```bash
opsecforge url "hello world@example.com"
opsecforge url "hello%20world" -d
opsecforge url "hello" --open
```

### `opsecforge open [tool]`
Open a tool page in your browser.

```bash
opsecforge open                    # List all tools
opsecforge open jwt-decoder        # Open JWT Decoder
opsecforge open hash-generator     # Open Hash Generator
```

## Privacy

All computation happens **locally** on your machine:
- UUID generation uses `crypto.randomUUID()` (Node.js built-in)
- Hashing uses Node.js `crypto` module
- No network requests are made during any operation
- No telemetry, no tracking, no analytics

## Links

- 🌐 [opsecforge.com](https://opsecforge.com)
- 🛠️ [All Tools](https://opsecforge.com/tools)
- 📝 [Blog](https://opsecforge.com/blog)

## License

MIT
