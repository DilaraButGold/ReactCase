import React from 'react';
import { Control, Controller, FieldErrors } from 'react-hook-form';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

interface FormInputProps extends TextInputProps {
    label: string;
    error?: string;
}

export const FormInput: React.FC<FormInputProps> = ({
    label,
    error,
    ...textInputProps
}) => {
    console.log('🔧 FormInput Render:', { label, error, value: textInputProps.value });

    return (
        <View style={styles.inputContainer}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                style={[styles.input, error && styles.inputError]}
                placeholderTextColor="#999"
                {...textInputProps}
            />
            {error && (
                <Text style={styles.errorText}>{error}</Text>
            )}
        </View>
    );
};

interface ControlledFormInputProps {
    label: string;
    control: Control<any>;
    name: string;
    errors: FieldErrors<any>;
    textInputProps?: TextInputProps;
    type?: 'text' | 'number';
}

export const ControlledFormInput: React.FC<ControlledFormInputProps> = ({
    label,
    control,
    name,
    errors,
    textInputProps = {},
    type = 'text'
}) => {
    console.log('🎯 ControlledFormInput:', {
        name,
        error: errors[name],
        errorType: typeof errors[name]?.message
    });

    return (
        <Controller
            control={control}
            name={name}
            render={({ field: { onChange, value } }) => {

                console.log('🔄 Controller Render:', { name, value, type });

                // ERROR HANDLING - EN BASIT YONTEM
                const errorMessage = errors[name]?.message;
                const errorText = errorMessage ? String(errorMessage) : undefined;

                // NUMBER HANDLING
                const handleChange = (text: string) => {
                    console.log('📝 Input Change:', { name, text, type });

                    if (type === 'number') {
                        const numValue = text === '' ? 0 : parseFloat(text) || 0;
                        console.log('🔢 Number Conversion:', { text, numValue });
                        onChange(numValue);
                    } else {
                        onChange(text);
                    }
                };

                // VALUE FORMATTING
                const displayValue = type === 'number'
                    ? (value === 0 || value === '0' ? '' : String(value))
                    : String(value || '');

                console.log('🎨 Display Value:', { name, value, displayValue });

                return (
                    <FormInput
                        label={label}
                        value={displayValue}
                        onChangeText={handleChange}
                        error={errorText}
                        {...textInputProps}
                    />
                );
            }}
        />
    );
};

const styles = StyleSheet.create({
    inputContainer: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 8,
        color: '#333',
    },
    input: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
        fontSize: 16,
    },
    inputError: {
        borderColor: 'red',
    },
    errorText: {
        color: 'red',
        fontSize: 12,
        marginTop: 5,
    },
});