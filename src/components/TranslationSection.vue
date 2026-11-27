<!-- src/components/TranslationSection.vue -->

<template>
    <v-container>
        <v-row>
            <v-col>
                <v-divider></v-divider>
                <div v-for="section in sections" :key="section.id" :class="'section-' + section.id">
                    <h2>{{ section.title }}</h2>
                    <h3>{{ section.subtitle }}</h3>
                    <p v-for="paragraph in section.body" :key="paragraph">
                        <template v-for="(part, i) in splitItalics(paragraph)" :key="i">
                            <em v-if="part.italic">{{ part.text }}</em>
                            <template v-else>{{ part.text }}</template>
                        </template>
                    </p>
                    <ol v-if="section.notes" class="notes">
                        <li v-for="note in section.notes" :key="note">{{ note }}</li>
                    </ol>
                    <v-divider></v-divider>
                </div>
            </v-col>
        </v-row>
    </v-container>
</template>

<script setup>
import { ref, nextTick, watch } from 'vue';
import { useRoute } from 'vue-router';
import ru from '../i18n/locales/ru.json';
import { splitItalics } from '../utils/italics';

const sections = ref(ru.sections);
const route = useRoute();

function scrollToSection(sectionId) {
    nextTick(() => {
        const sectionElement = document.querySelector(`.section-${sectionId}`);
        if (sectionElement) {
            sectionElement.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

watch(
    () => route.params.sectionId,
    (newSectionId) => {
        if (newSectionId) {
            scrollToSection(newSectionId);
        }
    },
    { immediate: true }
);
</script>

<style scoped>
.v-container {
    padding: 2rem;
    background: var(--background);
    color: var(--text-color);
}

/* в стихотворных фрагментах строки разделены переводом строки внутри абзаца */
p {
    white-space: pre-line;
}

/* примечания переводчика */
.notes {
    margin: 0.5rem 0 1rem;
    padding-left: 1.25rem;
    font-size: 0.85em;
    opacity: 0.75;
}
</style>
