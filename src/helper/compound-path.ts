import paper from '@sailfish/paper';

const isCompoundPath = (item: paper.Item | null | undefined): item is paper.CompoundPath =>
    Boolean(item && item.className === 'CompoundPath');

const isCompoundPathChild = (item: paper.Item): boolean => {
    if (item.parent) {
        return item.parent.className === 'CompoundPath';
    }
    return false;
};

const getItemsCompoundPath = (item: paper.Item): paper.CompoundPath | null => {
    const itemParent = item.parent;

    if (isCompoundPath(itemParent)) {
        return itemParent;
    }
    return null;
};

export {
    isCompoundPath,
    isCompoundPathChild,
    getItemsCompoundPath
};
