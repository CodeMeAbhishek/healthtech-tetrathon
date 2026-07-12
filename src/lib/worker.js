import { pipeline, env } from '@xenova/transformers';

// Configuration for privacy-first, browser-only execution
env.allowLocalModels = false;
env.useBrowserCache = true;

class PipelineSingleton {
    static task = 'zero-shot-classification';
    // Using distilbert for a good balance of accuracy and size (~230MB)
    // Could use a smaller model if needed, but distilbert is standard.
    static model = 'Xenova/distilbert-base-uncased-mnli';
    static instance = null;

    static async getInstance(progress_callback = null) {
        if (this.instance === null) {
            this.instance = pipeline(this.task, this.model, { progress_callback });
        }
        return this.instance;
    }
}

// Listen for messages from the main thread
self.addEventListener('message', async (event) => {
    let classifier = await PipelineSingleton.getInstance(x => {
        // Send progress updates back to the main thread
        self.postMessage(x);
    });

    // Perform the zero-shot classification
    let output = await classifier(event.data.text, event.data.labels, {
        multi_label: true,
    });

    // Send the output back to the main thread
    self.postMessage({
        status: 'complete',
        output: output,
    });
});
