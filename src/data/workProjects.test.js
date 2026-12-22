import { allProjects, getNextProject, inCategory, categoryLabel } from './workProjects';

test('next project after the first is the second', () => {
    expect(getNextProject(allProjects[0].route)).toBe(allProjects[1]);
});

test('next project after the last loops to the first', () => {
    expect(getNextProject(allProjects[allProjects.length - 1].route)).toBe(allProjects[0]);
});

test('a project not on the Work page points to the first', () => {
    expect(getNextProject('/projects/stairs-4u')).toBe(allProjects[0]);
});

test('every project route lives under /projects/', () => {
    expect(allProjects.every(p => p.route.startsWith('/projects/'))).toBe(true);
});

test('a project with two categories shows under both filters', () => {
    const odin = allProjects.find(p => p.route === '/projects/odin');
    expect(inCategory(odin, 'social')).toBe(true);
    expect(inCategory(odin, 'events')).toBe(true);
    expect(inCategory(odin, 'commercial')).toBe(false);
    expect(categoryLabel(odin)).toBe('Social & Event');
});
