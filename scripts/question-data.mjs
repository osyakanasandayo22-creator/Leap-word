// Keep the vocabulary block compatible with the existing range import scripts.
export function serializeUnits(units) {
 const fields=['wordNo','word','meaning','sentence','jp','jpBlank','jpAnswer'];
 const blocks=Object.entries(units).map(([key,entries])=>`${key}: [\n`+entries.map(e=>'  {\n'+fields.map(k=>`    ${k}: ${JSON.stringify(e[k])}`).join(',\n')+'\n  }').join(',\n')+'\n]');
 return 'const units = {\n\n'+blocks.join(',\n')+'\n  };';
}
