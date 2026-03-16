// configManager.ts
import * as vscode from "vscode";
import { GptViewProvider } from "./gptViewProvider";

export const PresetPrompt: { [key: string]: string } = {
    Prompt_explainCode: "# Explain the following code: \n",
    Prompt_generateCodeComment:
        "# Generate Chinese code comments for the following code, and return it in the form of code snippets: \n",
    Prompt_generateCodeUnitTest: "# Generate a unit test for the following code, returned as a snippet: \n",
    Prompt_generateCodeVulnerabilityDetection: "# Perform vulnerability detection for the following code: \n",
    Prompt_checkCode: "# Check the following code for errors and fix them if any: \n",
     Prompt_generateTestPrefix: "# Generate a test prefix for the following code: \n",
    Prompt_generateAssertion: "# Generate an assertion for the following code: \n"
};

export function updatePresetPrompts(config: vscode.WorkspaceConfiguration) {
    Object.keys(PresetPrompt).forEach((key) => {
        PresetPrompt[key] = config.get(key, PresetPrompt[key]);
    });
}

function updateProviderConfig(
    updatedConfig: vscode.WorkspaceConfiguration,
    provider: GptViewProvider
) {
    // 修改为 DeepSeek API 的 URL
    const newUrl = updatedConfig.get("RemoteUrl", "https://api.deepseek.com/v1/chat/completions").trim(); 
    const newModel = updatedConfig.get("model", "deepseek-chat").trim(); 
    const newStreamRec = updatedConfig.get("stream_rec", false);
    provider.setUrl(newUrl);
    provider.setModel(newModel);
    provider.setStreamMode(newStreamRec);
}

// 新增: 设置配置变更监听
export function setupConfigurationChangeListener(provider: GptViewProvider) {
    vscode.workspace.onDidChangeConfiguration((event) => {
        if (event.affectsConfiguration("UnitT")) {
            const updatedConfig = vscode.workspace.getConfiguration("UnitT");
            // 更新配置变量
            updatePresetPrompts(updatedConfig);
            updateProviderConfig(updatedConfig, provider);
            // 配置更改提示
            vscode.window.showInformationMessage("UnitT configuration updated");
        }
    });
}