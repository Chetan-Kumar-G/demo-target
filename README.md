# demo-target

The repository that [NightGuard AI](https://github.com/GuruPrasannaaManikandan/Night-Guard-AI) repairs during its overnight run. It holds the rules of a small lending library: members, loans, fines, a catalogue, search, holds, rooms and reports.

**The code quality problems in `src/` were put there on purpose**, during the hackathon, so that SonarQube has a realistic backlog to report. They are ordinary ones: unused imports, dead assignments, nested ternaries, repeated conditions, functions that do too much. The tests describe the behaviour that a repair has to keep.

Not every issue can be repaired without changing a public function, and some are left for a person on purpose.

## Use

Node.js 22.18 or newer. There are no dependencies.

```sh
npm run build   # checks syntax and imports, writes dist/
npm test
```

## SonarQube Cloud

Analysis runs in CI and from NightGuard's own scanner, so **Automatic Analysis has to be off** in the project (Administration → Analysis Method). CI needs the repository secret `SONAR_TOKEN`; without it the analysis step is skipped.
