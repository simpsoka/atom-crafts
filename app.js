import AtomCraftsView from './lib/atom-crafts-view.js';
import AtomCraftsProject from './lib/atom-crafts-project.js';
import template from './lib/atom-crafts-default-template.js';

document.addEventListener('DOMContentLoaded', () => {
    const editor = document.getElementById('json-editor');
    const craftContainer = document.getElementById('craft-container');

    const atomCraftsView = new AtomCraftsView();
    craftContainer.appendChild(atomCraftsView.getElement());

    let project;

    function updateDesign() {
        try {
            if (!project) {
                project = new AtomCraftsProject();
            }
            project.design = editor.value;
            atomCraftsView.canvas = project.canvas;
            atomCraftsView.message = null;
            updateProjectViews();
            setupEventListeners();
        } catch (error) {
            atomCraftsView.message = error.message;
        }
    }

    function updateProjectViews() {
        if (project.isValid) {
            atomCraftsView.updatePalettePicker(project.palette);
            atomCraftsView.updateLabels(project.rows, project.cols);
        }
    }

    function setupEventListeners() {
        project.emitter.on('dataDidChange', data => {
            editor.value = JSON.stringify(data, null, 2);
        });

        project.emitter.on('didChangeGridPosition', pos => {
            atomCraftsView.updateLabelHighlight(pos);
        });

        atomCraftsView.emitter.on('didSelectColorName', color => {
            project.selectedColorName = color;
        })

        atomCraftsView.emitter.on('didSelectPadding', padding => {
            project.pad(padding);
        })
    }

    editor.addEventListener('input', () => {
        updateDesign();
    });

    // Load default template
    editor.value = JSON.stringify(template, null, 2);
    updateDesign();
});
