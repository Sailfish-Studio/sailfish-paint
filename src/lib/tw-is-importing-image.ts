let _importingImage = false;

export const isImportingImage = (): boolean => _importingImage;

export const setImportingImage = (newImporting: boolean): void => {
    _importingImage = newImporting;
};
