import React from 'react';
import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
    title: string;
    variant?: 'primary' | 'secondary' | 'danger';
}

export const Button: React.FC<ButtonProps> = ({
    title,
    variant = 'primary',
    style,
    ...props
}) => {
    const getVariantStyle = () => {
        switch (variant) {
            case 'secondary':
                return styles.secondaryButton;
            case 'danger':
                return styles.dangerButton;
            default:
                return styles.primaryButton;
        }
    };

    const getTextVariantStyle = () => {
        switch (variant) {
            case 'secondary':
                return styles.secondaryButtonText;
            case 'danger':
                return styles.dangerButtonText;
            default:
                return styles.primaryButtonText;
        }
    };

    return (
        <TouchableOpacity
            style={[styles.button, getVariantStyle(), style]}
            {...props}
        >
            <Text style={[styles.buttonText, getTextVariantStyle()]}>
                {title}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 10,
    },
    primaryButton: {
        backgroundColor: '#007AFF',
    },
    secondaryButton: {
        backgroundColor: '#666',
    },
    dangerButton: {
        backgroundColor: '#FF3B30',
    },
    buttonText: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    primaryButtonText: {
        color: 'white',
    },
    secondaryButtonText: {
        color: 'white',
    },
    dangerButtonText: {
        color: 'white',
    },
});