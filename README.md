# Unit-AI

An intelligent programming assistant plugin for VSCode that helps with code generation, explanation, unit testing, and vulnerability detection.

## Features

- 🤖 AI-powered code generation and completion
- 📝 Code explanation and documentation
- 🧪 Automated unit test generation
- 🔍 Vulnerability detection
- 💬 Interactive chat interface
- 📚 Conversation history management

## Installation

### From Source

1. Clone the repository:
   ```sh
   git clone https://github.com/fuyujia0104/Unit-AI.git
   cd Unit-AI
   ```

2. Install dependencies:
   ```sh
   npm install
   ```

3. Open the project in VS Code:
   ```sh
   code .
   ```

4. Press F5 to start debugging (select "VS Code Extension Development" if prompted)

### From VSIX

1. Install the `vsce` tool:
   ```sh
   npm i vsce -g
   ```

2. Package the project:
   ```sh
   vsce package
   ```

3. Install the generated `.vsix` file in VS Code

## Configuration

Before using Unit-AI, you need to configure your API key:

1. Open VS Code settings
2. Search for "Unit-AI" or "UnitT"
3. Enter your DeepSeek API key in the "UnitT.apiKey" field
4. Optionally customize other settings such as model selection and prompts

## Usage

### Code Commands

- **Secure Generate**: Generate code with security considerations
- **Explain Code**: Get AI-powered code explanations
- **Generate Unit Tests**: Create unit tests for selected code
- **Generate Code Comments**: Add comments to your code
- **Vulnerability Detection**: Scan code for potential vulnerabilities
- **Check Code**: Identify and fix errors in your code
- **Generate Test Prefix**: Create test prefixes for unit tests
- **Generate Assertion**: Add assertions to your tests

### Chat Interface

- Open the Chat Explorer from the activity bar
- Start new conversations or view chat history
- Interact with the AI assistant for free-form queries

## Requirements

- Visual Studio Code 1.89.0 or higher
- Node.js
- DeepSeek API key

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

See [LICENSE](LICENSE.md) for details.

## Contact

For issues and questions, please visit our [GitHub Issues](https://github.com/fuyujia0104/Unit-AI/issues) page.
