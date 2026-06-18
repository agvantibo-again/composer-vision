import ComposerPrime from './ComposerPrime.json' with { type: 'json' };
/*
<details id="augmentation">
<summary><h1 class="inline">AUGMENTATION</h1></summary>
*/

/*
details: cost: int, isStackable: bool, description: string, incompatibleWith: tree
*/

function manifestFacet(containerSelector, name) {
    const mainContainer = document.querySelector(containerSelector);
    if (!mainContainer) {
        console.error(`Selector failed for target list ${mainContainer}`);
    }
    const safeFacetId = `facet-${name.toLowerCase().replace(/\s+/g, '-')}`;
    let facetDetailsGroup = document.getElementById(safeFacetId);

    if (!facetDetailsGroup) {
        facetDetailsGroup = document.createElement('details');
        facetDetailsGroup.id = safeFacetId;
        facetDetailsGroup.innerHTML = `
        <summary><h1 class="inline">${name.toUpperCase()}</h1></summary>
        <ul></ul>
        `;
        mainContainer.appendChild(facetDetailsGroup);
    }

    return facetDetailsGroup.querySelector('ul');
}


function insertAspect(targetUL, name, details) {
    if (!targetUL) return;
    const li = document.createElement('li');
    li.classList.add('aspect');

    const enemyFacets = details.incompatibleWith?.facets?.map(f => f.toUpperCase()) ?? [];
    const enemyAspectsNested = Object.values(details.incompatibleWith?.aspects ?? {});
    const enemyAspects = enemyAspectsNested.flat();

    const incompats = [...enemyFacets, ...enemyAspects].join(', ');

    const incompatibilityText = incompats ? `<p class="stats">Incompatible with <b class="header title">${incompats}</b>.<p>` : '<p class=stats title="No limitations to compatibility">Unicompatible</p>';
    const stackabilityText = details.isStackable === "yes" ? '<h2 title="STACKABLE" class="header inline"><i class="fa-solid fa-cubes"></i></h2>' : '';
    li.innerHTML = `
    <li class="aspect">
    <div class="flex relative">
      <h2 class="header title inline">${name}</h2> <h2 class="header cost inline">(${details.cost} msr):</h2>
      <div class="to-right flex vcenter">
        ${stackabilityText}
        <button>ADD</button>
      </div>
    </div>
      <div class="textblock">
        <p class="descript">${details.description}</p>
        ${incompatibilityText}
      </div>
    </li>
    `;
    targetUL.appendChild(li);
}

const facetContainer = '#leftPanel';
Object.entries(ComposerPrime.aspects).forEach(([facetName, aspectsList]) => {
    const targetUL = manifestFacet(facetContainer, facetName);
    Object.entries(aspectsList).forEach(([aspectName, aspectDetails]) => {
        insertAspect(targetUL, aspectName, aspectDetails);
    })
})
