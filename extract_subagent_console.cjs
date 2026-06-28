const fs = require('fs');
const path = require('path');

const ids = ['39e8f324-20ea-482b-9662-16f21821bfa3', '85afd85b-c4db-4a4a-84d6-a5832e606374'];

ids.forEach(id => {
    const transPath = path.join('C:', 'Users', 'HP', '.gemini', 'antigravity-ide', 'brain', id, '.system_generated', 'logs', 'transcript_full.jsonl');
    if (!fs.existsSync(transPath)) {
        console.log(`No transcript found for ID: ${id}`);
        return;
    }

    console.log(`\n=== SEARCHING TRANSCRIPT FOR: ${id} ===`);
    const lines = fs.readFileSync(transPath, 'utf8').split('\n');
    for (const line of lines) {
        if (!line.trim()) continue;
        try {
            const obj = JSON.parse(line);
            // Check if this step is capture_browser_console_logs
            const isConsoleCall = obj.tool_calls && obj.tool_calls.some(c => c.name === 'capture_browser_console_logs');
            // If we receive the tool response message
            if (obj.type === 'PLANNER_RESPONSE' && obj.content && obj.content.includes('capture_browser_console_logs')) {
                // Find console logs
            }

            // Look for the tool response output
            if (obj.tool_calls) {
                // parent call
            }

            // Let's parse and print any message that contains console logs content in the response
            if (obj.source === 'SYSTEM' && obj.content && (obj.content.includes('ConsoleLogs') || obj.content.includes('message') || obj.content.includes('log'))) {
                // If it's a response to capture_browser_console_logs
                console.log(`Step ${obj.step_index} System Output:`);
                console.log(obj.content.substring(0, 1000));
            }
        } catch (e) {
            // ignore
        }
    }
});
