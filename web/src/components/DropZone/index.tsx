import React, {useCallback, useState} from 'react';
import {useDropzone} from 'react-dropzone';
import {FiUpload} from 'react-icons/fi'
import './styles.css';

interface Props {
    onFileUpload: (file: File) => void;
}

const DropZone: React.FC<Props>= ({onFileUpload}) => {
    const [selectedFileUrl, setSelectedFileUrl] = useState('');

    const onDrop = useCallback((acceptedFiles: File[]) => {
        const file = acceptedFiles[0];

        if (!file) {
            alert('Envie uma imagem JPEG, PNG ou WEBP de até 2 MB.');
            return;
        }

        const fileUrl = URL.createObjectURL(file);

        setSelectedFileUrl(fileUrl);
        onFileUpload(file)
    },[onFileUpload])

    const {getRootProps, getInputProps} = useDropzone({
        onDrop,
        // mesmos formatos aceitos pelo servidor
        accept: 'image/jpeg,image/png,image/webp',
        maxSize: 2 * 1024 * 1024,
        multiple: false,
    })


    return(
        <div className="dropzone" {...getRootProps()}>
            <input {...getInputProps()} />

            {
                selectedFileUrl? <img src={selectedFileUrl} alt="point thumbnail"/>
                :   (<p>
                        <FiUpload/>
                        Imagem do estabelecimento
                    </p>)
            }

            
        </div>
    )
}

export default DropZone;